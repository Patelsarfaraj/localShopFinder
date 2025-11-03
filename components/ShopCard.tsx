import React from 'react';
import { Shop } from '../types';
import { ExternalLinkIcon } from './icons';

interface ShopCardProps {
    shop: Shop;
    isRecommended?: boolean;
    viewMode: 'grid' | 'list';
}

const StarRating: React.FC<{ rating: number }> = ({ rating }) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

    return (
        <div className="flex items-center text-yellow-400">
            {[...Array(fullStars)].map((_, i) => <span key={`full-${i}`}>★</span>)}
            {halfStar && <span className="text-yellow-400 opacity-70">★</span>}
            {[...Array(emptyStars)].map((_, i) => <span key={`empty-${i}`} className="text-gray-600">★</span>)}
            <span className="ml-2 text-sm font-medium text-gray-400">{rating.toFixed(1)}</span>
        </div>
    );
};


export const ShopCard: React.FC<ShopCardProps> = ({ shop, isRecommended = false, viewMode }) => {
    const cardBaseClasses = "bg-slate-800/60 backdrop-blur-lg rounded-lg shadow-md overflow-hidden transition-all duration-300 group";
    const recommendedBorder = isRecommended 
        ? "ring-2 ring-purple-500 shadow-purple-500/20" 
        : "ring-1 ring-slate-700/50 hover:ring-purple-500/50";

    const content = (
        <>
            <div className="p-5 flex flex-col flex-grow">
                <div className="flex justify-between items-start">
                    <h3 className="text-lg font-bold text-slate-100 flex-1 pr-2 group-hover:text-purple-400 transition-colors">{shop.name}</h3>
                    <div className="flex-shrink-0">
                        <StarRating rating={shop.rating} />
                    </div>
                </div>
                <p className="text-sm text-purple-400 font-medium mt-1">{shop.category}</p>
                <p className="text-xs text-slate-400 mt-2">{shop.address}</p>
                <p className="text-sm text-slate-300 mt-4 flex-grow">{shop.description}</p>
            </div>
            <div className="p-4 bg-slate-900/50 mt-auto">
                <a 
                    href={shop.maps_uri}
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex items-center justify-center gap-2 w-full text-center px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 transition-colors"
                >
                    View on Map <ExternalLinkIcon />
                </a>
            </div>
        </>
    );

    if (viewMode === 'grid') {
        return (
            <div className={`${cardBaseClasses} ${recommendedBorder} flex flex-col`}>
                {content}
            </div>
        );
    }
    
    // List view
    return (
        <div className={`${cardBaseClasses} ${recommendedBorder} mb-4 w-full flex flex-col sm:flex-row`}>
             <div className="p-5 flex flex-col flex-grow">
                <div className="flex flex-col sm:flex-row justify-between items-start">
                    <div className="flex-1 mb-2 sm:mb-0">
                        <h3 className="text-lg font-bold text-slate-100 group-hover:text-purple-400 transition-colors">{shop.name}</h3>
                        <p className="text-sm text-purple-400 font-medium">{shop.category}</p>
                        <p className="text-xs text-slate-400 mt-1">{shop.address}</p>
                    </div>
                    <div className="flex-shrink-0">
                        <StarRating rating={shop.rating} />
                    </div>
                </div>
                <p className="text-sm text-slate-300 mt-3 flex-grow">{shop.description}</p>
            </div>
            <div className="p-4 bg-slate-900/50 sm:border-l sm:border-slate-700 flex-shrink-0 flex items-center">
                 <a 
                    href={shop.maps_uri}
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex items-center justify-center gap-2 w-full sm:w-auto text-center px-6 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 transition-colors"
                >
                    View on Map <ExternalLinkIcon />
                </a>
            </div>
        </div>
    );
};