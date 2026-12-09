import React, { useState, useEffect } from 'react';
import { ShieldCheck, ExternalLink, MapPin, RefreshCw } from 'lucide-react';
import { searchPolice } from '../services/placesService';
import useGeolocation from '../hooks/useGeolocation';
import MapView from '../components/MapView';
import SkeletonCard from '../components/SkeletonCard';
import toast from 'react-hot-toast';

const PoliceStations = () => {
  const { location, error: geoError, loading: geoLoading, getLocation } = useGeolocation();
  const [stations, setStations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetched, setFetched] = useState(false);

  useEffect(() => {
    getLocation();
  }, [getLocation]);

  // Only fetch once we have REAL GPS coords — never fall back to hardcoded Delhi
  useEffect(() => {
    if (location?.lat && location?.lng && !fetched) {
      fetchPolice(location.lat, location.lng);
      setFetched(true);
    }
  }, [location, fetched]);

  const fetchPolice = async (lat, lng) => {
    setLoading(true);
    try {
      const res = await searchPolice({ lat, lng, radius: 10000 });
      const places = res.data.places || [];
      if (places.length === 0) toast('No police stations found nearby.');
      setStations(places);
    } catch (err) {
      toast.error('Could not fetch police stations.');
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = () => {
    setFetched(false);
    setStations([]);
    getLocation();
  };

  const markers = stations.slice(0, 15).map(s => ({
    lat: s.location?.lat,
    lng: s.location?.lng,
    type: 'police',
    popup: { title: s.name, rating: s.rating, link: s.mapsLink },
  })).filter(m => m.lat && m.lng);

  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">Nearby Police Stations</h1>
          <p className="text-xs sm:text-sm text-gray-500">Official police stations and law enforcement assistance near your position</p>
        </div>
        <button onClick={handleRefresh} className="btn-primary text-xs py-2 px-3 flex items-center gap-1.5">
          <RefreshCw className="w-3.5 h-3.5" /> Refresh
        </button>
      </div>

      {geoLoading && (
        <div className="card p-3 flex items-center gap-2 text-sm text-blue-600 bg-blue-50 border border-blue-200">
          <MapPin className="w-4 h-4 animate-pulse" />
          <span>Getting your location... Please allow location access if prompted.</span>
        </div>
      )}
      {geoError && (
        <div className="card p-3 flex items-center justify-between text-sm text-red-600 bg-red-50 border border-red-200">
          <span>📍 {geoError}</span>
          <button onClick={getLocation} className="text-xs underline font-bold">Retry</button>
        </div>
      )}
      {location && (
        <p className="text-xs text-gray-400 flex items-center gap-1">
          <MapPin className="w-3 h-3" />
          Showing results near: {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
        </p>
      )}

      {location && (
        <MapView center={[location.lat, location.lng]} zoom={13} height="350px" markers={markers} />
      )}

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : stations.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {stations.map((s, idx) => (
            <div key={idx} className="card p-6 border-l-4 border-l-blue-600 space-y-3">
              <div className="flex items-start justify-between">
                <h3 className="font-bold text-sm text-gray-900">{s.name}</h3>
                <ShieldCheck className="w-4 h-4 text-blue-500 flex-shrink-0" />
              </div>
              <p className="text-xs text-gray-500">📍 {s.address}</p>
              <div className="pt-2">
                <a
                  href={s.mapsLink || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-xs py-2 px-4 inline-flex items-center gap-1.5 w-full justify-center"
                >
                  <span>View on Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      ) : !geoLoading && !loading ? (
        <div className="card p-12 text-center text-gray-500">
          {location
            ? 'No police stations found nearby. Check Google Places API billing or try refreshing.'
            : 'Waiting for location access...'}
        </div>
      ) : null}
    </div>
  );
};

export default PoliceStations;
