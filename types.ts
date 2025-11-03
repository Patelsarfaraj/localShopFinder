export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface Shop {
  name: string;
  address: string;
  category: string;
  rating: number;
  description: string;
  maps_uri: string;
}

export interface Recommendation {
  name: string;
  reason: string;
}

export interface GroundingSource {
    uri: string;
    title: string;
}

export interface ParsedResponse {
  summary?: string;
  shops?: Shop[];
  recommendation?: Recommendation;
  clarification?: string;
  error?: string;
  sources?: GroundingSource[];
}
