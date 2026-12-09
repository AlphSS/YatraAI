import React, { useState, useEffect } from 'react';
import { Utensils, Search, MapPin, Navigation } from 'lucide-react';
import { searchRestaurants } from '../services/placesService';
import useGeolocation from '../hooks/useGeolocation';
import PlaceCard from '../components/PlaceCard';
import SkeletonCard from '../components/SkeletonCard';
import MapView from '../components/MapView';
import toast from 'react-hot-toast';

const Restaurants = () => {
  const { location: gpsLocation, loading: geoLoading, getLocation } = useGeolocation();
  const [destination, setDestination] = useState('');
  const [cuisine, setCuisine] = useState('');
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(false);
  const [mapCenter, setMapCenter] = useState(null);
  const [usingGPS, setUsingGPS] = useState(false);

  const handleSearch = async (e) => {
    e?.preventDefault();
    if (!destination.trim()) {
      toast.error('Please enter a city or area to search.');
      return;
    }
    setUsingGPS(false);
    setLoading(true);
    try {
      const res = await searchRestaurants({ destination, cuisine });
      const places = res.data.places || [];
      setRestaurants(places);
      if (res.data.location) setMapCenter(res.data.location);
      if (places.length === 0) toast('No restaurants found. Try a different location.');
    } catch (err) {
      toast.error('Failed to search restaurants.');
    } finally {
      setLoading(false);
    }
  };

  const handleUseMyLocation = async () => {
    getLocation();
    setUsingGPS(true);
  };

  // When GPS location arrives after clicking "Use My Location"
  useEffect(() => {
    if (usingGPS && gpsLocation?.lat && gpsLocation?.lng) {
      setLoading(true);
      setDestination('');
      searchRestaurants({ lat: gpsLocation.lat, lng: gpsLocation.lng, radius: 5000, cuisine })
        .then(res => {
          const places = res.data.places || [];
          setRestaurants(places);
          setMapCenter({ lat: gpsLocation.lat, lng: gpsLocation.lng });
          if (places.length === 0) toast('No restaurants found near your location.');
        })
        .catch(() => toast.error('Failed to fetch nearby restaurants.'))
        .finally(() => setLoading(false));
      setUsingGPS(false);
    }
  }, [gpsLocation, usingGPS]);

  const markers = restaurants.slice(0, 15).map(r => ({
    lat: r.location?.lat,
    lng: r.location?.lng,
    type: 'restaurant',
    popup: { title: r.name, rating: r.rating, link: r.mapsLink },
  })).filter(m => m.lat && m.lng);

  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">Restaurants & Dining</h1>
        <p className="text-xs sm:text-sm text-gray-500">Discover top-rated culinary spots, local cafes, and traditional eateries</p>
      </div>

      <form onSubmit={handleSearch} className="card p-4 sm:p-5 space-y-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="City or area (e.g. Mumbai, Candolim)..."
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="input-field pl-10 text-sm py-2.5"
            />
          </div>
          <input
            type="text"
            placeholder="Cuisine (e.g. Seafood, Italian)..."
            value={cuisine}
            onChange={(e) => setCuisine(e.target.value)}
            className="input-field text-sm py-2.5 sm:w-52"
          />
        </div>
        <div className="flex gap-3">
          <button type="submit" disabled={loading} className="btn-primary py-2.5 px-5 text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 flex-1">
            <Search className="w-4 h-4" /> <span>Search Dining</span>
          </button>
          <button
            type="button"
            onClick={handleUseMyLocation}
            disabled={loading || geoLoading}
            className="btn-secondary py-2.5 px-4 text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5"
          >
            <Navigation className="w-4 h-4" />
            <span>{geoLoading ? 'Locating...' : 'Near Me'}</span>
          </button>
        </div>
      </form>

      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      )}

      {!loading && restaurants.length > 0 && (
        <div className="space-y-6">
          {mapCenter && (
            <MapView
              center={[mapCenter.lat, mapCenter.lng]}
              zoom={14}
              height="350px"
              markers={markers}
            />
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {restaurants.map((place) => (
              <PlaceCard key={place.placeId} place={place} type="restaurant" />
            ))}
          </div>
        </div>
      )}

      {!loading && restaurants.length === 0 && (
        <div className="card p-12 text-center text-gray-500">
          Search for a city above or click <strong>Near Me</strong> to find restaurants near your location.
        </div>
      )}
    </div>
  );
};

export default Restaurants;
