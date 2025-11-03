import React, { useState } from 'react';
import { Coordinates, ParsedResponse } from '../types';
import { findShops } from '../services/geminiService';
import { SearchBar } from './SearchBar';
import { LocationControl } from './LocationControl';
import { Loader } from './Loader';
import { ResultsView } from './ResultsView';

type LocationMode = 'none' | 'geo' | 'manual';
type GeoStatus = 'idle' | 'loading' | 'success' | 'error';

export const ShopFinder: React.FC = () => {
    const [locationMode, setLocationMode] = useState<LocationMode>('none');
    const [coordinates, setCoordinates] = useState<Coordinates | null>(null);
    const [manualLocation, setManualLocation] = useState<string>('');
    
    const [geoStatus, setGeoStatus] = useState<GeoStatus>('idle');
    const [geoError, setGeoError] = useState<string | null>(null);

    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [response, setResponse] = useState<ParsedResponse | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

    const handleGetGeolocation = () => {
        if (!navigator.geolocation) {
            setGeoStatus('error');
            setGeoError('Geolocation is not supported by your browser.');
            return;
        }

        setGeoStatus('loading');
        setGeoError(null);
        setError(null);
        setResponse(null);

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const coords: Coordinates = {
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude,
                };
                setCoordinates(coords);
                setLocationMode('geo');
                setGeoStatus('success');
            },
            (err) => {
                setGeoStatus('error');
                setGeoError(err.message || "Unable to retrieve your location.");
            }
        );
    };
    
    const handleSetManualLocation = (location: string) => {
        if (!location.trim()) return;
        setManualLocation(location);
        setLocationMode('manual');
        setCoordinates(null);
        setError(null);
        setResponse(null);
    };


    const handleSearch = async (query: string) => {
        const searchLocation = locationMode === 'geo' ? coordinates : manualLocation;

        if (!searchLocation) {
            setError("Please set a location before searching.");
            return;
        }

        setIsLoading(true);
        setError(null);
        setResponse(null);

        const result = await findShops(query, searchLocation);
        
        if (result.error) {
            setError(result.error);
            setResponse(null);
        } else {
            setResponse(result);
            setError(null);
        }

        setIsLoading(false);
    };
    
    return (
        <div className="space-y-6 max-w-5xl mx-auto">
            <LocationControl 
                locationMode={locationMode}
                manualLocation={manualLocation}
                geoStatus={geoStatus}
                geoError={geoError}
                onGetGeolocation={handleGetGeolocation}
                onSetManualLocation={handleSetManualLocation}
            />

            <SearchBar 
                onSearch={handleSearch} 
                isLoading={isLoading} 
                disabled={locationMode === 'none' || geoStatus === 'loading'}
            />
            
            {locationMode !== 'none' && !isLoading && !response && !error && (
                 <div className="text-center text-slate-400 pt-4">
                    <p>Your location is set. What are you looking for?</p>
                </div>
            )}
            
            {locationMode === 'none' && !geoError && (
                 <div className="text-center text-slate-400 pt-4">
                    <p>Please set a location to begin your search.</p>
                </div>
            )}


            {isLoading && <Loader />}

            {error && (
                <div className="p-4 text-center text-red-300 bg-red-900/50 border border-red-700 rounded-lg">
                    <p><strong>Oops! Something went wrong.</strong></p>
                    <p>{error}</p>
                </div>
            )}
            
            {response?.clarification && !isLoading && (
                 <div className="p-4 text-center text-blue-300 bg-blue-900/50 border border-blue-700 rounded-lg">
                    <p>{response.clarification}</p>
                 </div>
            )}

            {response && (response.shops || response.summary) && !isLoading && !response.error && (
                <ResultsView response={response} viewMode={viewMode} setViewMode={setViewMode} />
            )}
        </div>
    );
};