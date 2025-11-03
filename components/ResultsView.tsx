import React from 'react';
import { ParsedResponse, Shop } from '../types';
import { ShopCard } from './ShopCard';
import { RecommendationCard } from './RecommendationCard';
import { GridIcon, ListIcon } from './icons';

interface ResultsViewProps {
    response: ParsedResponse;
    viewMode: 'grid' | 'list';
    setViewMode: (mode: 'grid' | 'list') => void;
}

export const ResultsView: React.FC<ResultsViewProps> = ({ response, viewMode, setViewMode }) => {
    const { summary, shops, recommendation, sources } = response;

    const recommendedShop = shops?.find(s => s.name === recommendation?.name);

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <h2 className="text-2xl font-semibold text-center sm:text-left text-slate-300">{summary}</h2>
                <div className="flex items-center gap-2 bg-slate-800/60 backdrop-blur-lg p-1 rounded-lg border border-slate-700">
                    <button 
                        onClick={() => setViewMode('grid')} 
                        className={`px-3 py-1 rounded-md transition-colors ${viewMode === 'grid' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:bg-slate-700'}`}
                        aria-label="Grid View"
                    >
                        <GridIcon />
                    </button>
                    <button 
                        onClick={() => setViewMode('list')} 
                        className={`px-3 py-1 rounded-md transition-colors ${viewMode === 'list' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:bg-slate-700'}`}
                        aria-label="List View"
                    >
                        <ListIcon />
                    </button>
                </div>
            </div>
            
            {recommendation && recommendedShop && (
                <RecommendationCard 
                    shop={recommendedShop}
                    reason={recommendation.reason}
                    viewMode={viewMode}
                />
            )}
            
            <div className={viewMode === 'grid' 
                ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-6" 
                : "flex flex-col pt-6"
            }>
                {shops?.map((shop, index) => (
                    <ShopCard key={`${shop.name}-${index}`} shop={shop} viewMode={viewMode} />
                ))}
            </div>

             {sources && sources.length > 0 && (
                <div className="pt-4 mt-6 border-t border-slate-700">
                    <h4 className="text-sm font-semibold text-slate-400 mb-2">Sources:</h4>
                    <ul className="list-disc list-inside text-xs text-slate-500 space-y-1">
                        {sources.map((source, index) => (
                            <li key={index}>
                                <a href={source.uri} target="_blank" rel="noopener noreferrer" className="hover:text-purple-400 transition-colors">
                                    {source.title || source.uri}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};