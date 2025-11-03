import React, { useState } from 'react';
import { LocationIcon, SearchIcon } from './icons';

type LocationMode = 'none' | 'geo' | 'manual';
type GeoStatus = 'idle' | 'loading' | 'success' | 'error';

interface LocationControlProps {
    locationMode: LocationMode;
    manualLocation: string;
    geoStatus: GeoStatus;
    geoError: string | null;
    onGetGeolocation: () => void;
    onSetManualLocation: (location: string) => void;
}

export const LocationControl: React.FC<LocationControlProps> = ({
    locationMode,
    manualLocation,
    geoStatus,
    geoError,
    onGetGeolocation,
    onSetManualLocation
}) => {
    const [isEditing, setIsEditing] = useState(false);
    const [manualInput, setManualInput] = useState('');

    const handleManualSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (manualInput.trim()) {
            onSetManualLocation(manualInput.trim());
            setIsEditing(false);
        }
    };

    const handleUseCurrentLocation = () => {
        onGetGeolocation();
        setIsEditing(false);
    };

    const renderStatus = () => {
        if (geoStatus === 'loading') {
            return (
                 <div className="flex items-center gap-2 text-slate-300">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-purple-400"></div>
                    <span>Finding your location...</span>
                </div>
            );
        }
        if (locationMode === 'geo') {
            return <p><span className="text-green-400">●</span> Searching near your current location.</p>;
        }
        if (locationMode === 'manual') {
            return <p><span className="text-green-400">●</span> Searching in: <span className="font-semibold">{manualLocation}</span></p>;
        }
         if (geoError) {
             return <p className="text-red-400"><strong>Location Error:</strong> {geoError}</p>;
         }
        return <p>Location not set.</p>;
    };

    return (
        <div className="w-full max-w-2xl mx-auto p-3 text-sm text-slate-300 bg-slate-800/60 backdrop-blur-lg border border-slate-700 rounded-lg">
            {!isEditing ? (
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <LocationIcon className="h-5 w-5 text-purple-400" />
                        {renderStatus()}
                    </div>
                    <button onClick={() => setIsEditing(true)} className="font-semibold text-purple-400 hover:text-purple-300 transition-colors">
                        (Change)
                    </button>
                </div>
            ) : (
                <div className="space-y-3">
                    <form onSubmit={handleManualSubmit} className="flex gap-2">
                        <input
                            type="text"
                            value={manualInput}
                            onChange={(e) => setManualInput(e.target.value)}
                            placeholder="Enter a city, address, or zip code"
                            className="flex-grow p-2 text-sm text-slate-100 bg-slate-700/80 border border-slate-600 rounded-md focus:ring-1 focus:ring-purple-500 focus:outline-none"
                            autoFocus
                        />
                        <button type="submit" className="px-4 py-1.5 font-semibold text-white bg-indigo-600 rounded-md hover:bg-indigo-700 transition-colors">
                            Set
                        </button>
                    </form>
                    <div className="flex items-center justify-between">
                         <button
                            onClick={handleUseCurrentLocation}
                            className="flex items-center gap-2 px-3 py-1.5 text-sm font-semibold bg-slate-700 hover:bg-slate-600 rounded-md transition-colors"
                        >
                            <LocationIcon />
                            Use Current Location
                        </button>
                         <button onClick={() => setIsEditing(false)} className="text-xs text-slate-400 hover:underline">
                            Cancel
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};