import React, { useState } from 'react';
import { SearchIcon } from './icons';

interface SearchBarProps {
    onSearch: (query: string) => void;
    isLoading: boolean;
    disabled: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch, isLoading, disabled }) => {
    const [query, setQuery] = useState('');
    const [placeholder, setPlaceholder] = useState('e.g., "quiet coffee shops with wifi"');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (query.trim() && !isLoading && !disabled) {
            onSearch(query.trim());
        }
    };

    return (
        <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
            <div className="relative">
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={placeholder}
                    disabled={disabled}
                    className="w-full p-4 pl-12 text-lg text-slate-100 bg-slate-800/60 backdrop-blur-lg border border-slate-700 rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none transition-all disabled:opacity-50"
                />
                <div className="absolute inset-y-0 left-0 flex items-center pl-4">
                     <SearchIcon className="h-6 w-6 text-slate-400" />
                </div>
                <button
                    type="submit"
                    disabled={isLoading || disabled || !query.trim()}
                    className="absolute inset-y-0 right-0 flex items-center justify-center px-6 m-1.5 font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-indigo-500 disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors"
                >
                    {isLoading ? 'Searching...' : 'Search'}
                </button>
            </div>
             {disabled && <p className="text-center text-sm text-yellow-400 mt-2">Please set a location to enable search.</p>}
        </form>
    );
};