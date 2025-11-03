import React from 'react';
import { Shop } from '../types';
import { ShopCard } from './ShopCard';

interface RecommendationCardProps {
    shop: Shop;
    reason: string;
    viewMode: 'grid' | 'list';
}

export const RecommendationCard: React.FC<RecommendationCardProps> = ({ shop, reason, viewMode }) => {
    return (
        <div className="bg-slate-900/70 backdrop-blur-xl border border-purple-500/30 rounded-lg p-4 relative">
            <div className="absolute -top-px -left-px -right-px -bottom-px rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 opacity-20 animate-pulse"></div>
            <h3 className="text-xl font-bold text-center mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-500">🎯 Top Pick For You</h3>
            <div className="max-w-2xl mx-auto">
                <ShopCard 
                    shop={shop} 
                    isRecommended={true}
                    viewMode={viewMode}
                />
                <p className="text-center mt-4 text-slate-300 text-sm p-2 bg-slate-800/50 rounded-md">
                    <strong>Reason:</strong> {reason}
                </p>
            </div>
        </div>
    );
};