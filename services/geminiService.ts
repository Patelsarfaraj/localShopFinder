import { GoogleGenAI } from "@google/genai";
import { Coordinates, ParsedResponse, GroundingSource, Shop } from "../types";

// API_KEY is expected to be in the environment.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

const systemInstruction = `You are a helpful local guide assistant. Your goal is to help users find places near them.
Based on the user's query and location, you will provide a list of relevant shops, a summary, and a top recommendation.
The user's location is provided via grounding tools, you don't need to state it.
You MUST respond with a valid JSON object enclosed in a markdown code block (e.g., \`\`\`json ... \`\`\`).
Do not include any text outside of the JSON markdown block.

The JSON object must have the following structure:
{
  "summary": "A one-sentence summary of the results that matches the user's query.",
  "shops": [
    {
      "name": "Name of the shop or place.",
      "address": "Full address of the shop.",
      "category": "Category of the shop (e.g., 'Coffee Shop', 'Bookstore').",
      "rating": "User rating, from 1 to 5.",
      "description": "A brief, one-sentence description of the shop."
    }
  ],
  "recommendation": {
    "name": "The name of the recommended shop. Must match one of the shops in the list.",
    "reason": "A short reason why this shop is the top recommendation."
  },
  "clarification": "If the user's query is too vague, ask a clarifying question instead of providing results. In this case, the other fields should be null."
}

- Provide 3-5 shops.
- If the user query is vague (e.g. "food"), use the "clarification" field to ask for more details and leave other fields null.
- Do not invent shops. Use the information from the Google Maps tool.
`;

const parseJsonResponse = (text: string): ParsedResponse => {
    const jsonRegex = /```json\s*([\s\S]*?)\s*```/;
    const match = text.match(jsonRegex);
    if (match && match[1]) {
        try {
            return JSON.parse(match[1]) as ParsedResponse;
        } catch (e) {
            console.error("Failed to parse JSON from model response:", e);
            return { error: "The model returned an invalid format." };
        }
    }
    // Fallback for cases where the model doesn't use a markdown block
    if (text.trim().startsWith('{')) {
        try {
            return JSON.parse(text) as ParsedResponse;
        } catch (e) {
             // Fall through to error
        }
    }
    console.error("Could not find a valid JSON response from the model.", text);
    return { error: "Could not find a valid JSON response from the model." };
};

export const findShops = async (query: string, location: Coordinates | string): Promise<ParsedResponse> => {
    try {
        let contents: string;
        let toolConfig: any = {};

        if (typeof location === 'string') {
            contents = `Find shops in "${location}" based on this query: "${query}"`;
            // No specific latLng needed, Maps API can handle string locations
        } else {
            contents = `Find shops near me based on this query: "${query}"`;
            toolConfig = {
                retrievalConfig: {
                    latLng: {
                        latitude: location.latitude,
                        longitude: location.longitude,
                    },
                },
            };
        }

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: contents,
            config: {
                systemInstruction,
                tools: [{ googleMaps: {} }],
                toolConfig: toolConfig,
            },
        });
        
        const text = response.text;
        const parsedData = parseJsonResponse(text);
        
        if (parsedData.error) {
            return parsedData;
        }

        const groundingMetadata = response.candidates?.[0]?.groundingMetadata;
        let sources: GroundingSource[] = [];

        if (groundingMetadata?.groundingChunks) {
            sources = groundingMetadata.groundingChunks
                .filter(chunk => chunk.maps)
                .map(chunk => ({
                    uri: chunk.maps.uri,
                    title: chunk.maps.title
                }));
        }
        
        // Enrich shops with maps_uri from grounding sources
        const shopsWithUri = parsedData.shops?.map((shop: Omit<Shop, 'maps_uri'>) => {
             const source = sources.find(s => s.title.toLowerCase().includes(shop.name.toLowerCase()));
             return { ...shop, maps_uri: source?.uri || '' };
        });

        return {
            ...parsedData,
            shops: shopsWithUri || [],
            sources: sources
        };

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        if (error instanceof Error) {
            return { error: `Failed to get recommendations. ${error.message}` };
        }
        return { error: "An unknown error occurred while fetching recommendations." };
    }
};