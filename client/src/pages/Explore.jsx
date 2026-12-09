import React, { useState, useEffect } from 'react';
import { Compass, Search, MapPin, Navigation, Sparkles, Filter, RefreshCw } from 'lucide-react';
import { searchAttractions } from '../services/placesService';
import useGeolocation from '../hooks/useGeolocation';
import PlaceCard from '../components/PlaceCard';
import SkeletonCard from '../components/SkeletonCard';
import MapView from '../components/MapView';
import toast from 'react-hot-toast';

const POPULAR_DESTINATIONS = [
  'Goa', 'Jaipur', 'Manali', 'Kerala', 'Varanasi', 'Udaipur', 'Agra', 'Delhi'
];

const CATEGORIES = [
  { id: 'all', label: 'All Attractions' },
  { id: 'forts', label: 'Forts & Palaces' },
  { id: 'nature', label: 'Beaches & Nature' },
  { id: 'heritage', label: 'Temples & Heritage' },
  { id: 'market', label: 'Bazaars & Culture' },
];

const Explore = () => {
  const [destination, setDestination] = useState('Goa');
  const [attractions, setAttractions] = useState([]);
  const [filteredAttractions, setFilteredAttractions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [location, setLocation] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');
  const [usingGPS, setUsingGPS] = useState(false);

  const { coordinates: userCoords, loading: geoLoading, error: geoError, refresh: refreshGeo } = useGeolocation();

  // Load initial destination on mount
  useEffect(() => {
    fetchAttractions({ dest: 'Goa' });
  }, []);

  const fetchAttractions = async ({ dest = '', lat = null, lng = null }) => {
    setLoading(true);
    setSearched(true);
    try {
      const params = {};
      if (lat && lng) {
        params.lat = lat;
        params.lng = lng;
        params.radius = 20000;
        setUsingGPS(true);
      } else if (dest) {
        params.destination = dest;
        setUsingGPS(false);
      }
      const res = await searchAttractions(params);
      const places = res.data.places || [];
      setAttractions(places);
      setFilteredAttractions(places);
      if (res.data.location) {
        setLocation(res.data.location);
      } else if (lat && lng) {
        setLocation({ lat, lng });
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to search attractions.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e?.preventDefault();
    if (!destination.trim()) return;
    setActiveCategory('all');
    fetchAttractions({ dest: destination });
  };

  const handleNearMe = () => {
    if (!userCoords) {
      toast.error('Detecting GPS location... please allow location access.');
      refreshGeo();
      return;
    }
    setDestination('My Current Location');
    setActiveCategory('all');
    fetchAttractions({ lat: userCoords.latitude, lng: userCoords.longitude });
  };

  const handleSelectPopular = (city) => {
    setDestination(city);
    setActiveCategory('all');
    fetchAttractions({ dest: city });
  };

  const handleFilterCategory = (catId) => {
    setActiveCategory(catId);
    if (catId === 'all') {
      setFilteredAttractions(attractions);
      return;
    }

    const filtered = attractions.filter(place => {
      const text = `${place.name} ${place.address || ''} ${(place.types || []).join(' ')}`.toLowerCase();
      if (catId === 'forts') return text.includes('fort') || text.includes('palace') || text.includes('mahal') || text.includes('castle');
      if (catId === 'nature') return text.includes('beach') || text.includes('waterfall') || text.includes('lake') || text.includes('hill') || text.includes('park') || text.includes('point');
      if (catId === 'heritage') return text.includes('temple') || text.includes('mandir') || text.includes('mosque') || text.includes('church') || text.includes('heritage') || text.includes('monument');
      if (catId === 'market') return text.includes('market') || text.includes('bazaar') || text.includes('street') || text.includes('mall');
      return true;
    });

    setFilteredAttractions(filtered);
  };

  const markers = filteredAttractions.slice(0, 20).map(a => ({
    lat: a.location?.lat,
    lng: a.location?.lng,
    type: 'attraction',
    popup: { title: a.name, rating: a.rating, link: a.mapsLink },
  })).filter(m => m.lat && m.lng);

  return (
    <div className="space-y-8 animate-fade-in max-w-7xl mx-auto pb-20">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
            Explore Destinations & Nearby Attractions
          </h1>
          <p className="text-sm sm:text-base text-gray-500 mt-1">
            Discover iconic landmarks, scenic view points, and heritage wonders with verified photos
          </p>
        </div>

        {/* GPS Near Me Button */}
        <button
          onClick={handleNearMe}
          disabled={loading || geoLoading}
          className="btn-secondary py-3 px-5 text-sm font-bold flex items-center justify-center gap-2 hover:border-primary-400 hover:text-primary-700 shadow-sm flex-shrink-0"
        >
          <Navigation className={`w-4 h-4 text-primary-600 ${geoLoading ? 'animate-spin' : ''}`} />
          <span>{usingGPS ? 'GPS Active' : 'Explore Near Me'}</span>
        </button>
      </div>

      {/* Search Input Bar */}
      <form onSubmit={handleSearch} className="card p-4 sm:p-5 flex flex-col sm:flex-row gap-3 shadow-md border-slate-200">
        <div className="relative flex-1">
          <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search attractions in any city (e.g. Jaipur, Manali, Kerala, Goa)..."
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="input-field pl-12 text-sm sm:text-base py-3.5 font-medium"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="btn-primary py-3.5 px-8 text-sm sm:text-base font-bold flex items-center justify-center gap-2 shadow-md flex-shrink-0"
        >
          <Search className="w-5 h-5" />
          <span>Explore Sights</span>
        </button>
      </form>

      {/* Popular Destination Quick Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        <span className="text-xs font-bold text-gray-400 uppercase tracking-wider flex-shrink-0 mr-1">
          Trending:
        </span>
        {POPULAR_DESTINATIONS.map(city => (
          <button
            key={city}
            onClick={() => handleSelectPopular(city)}
            className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
              destination.toLowerCase() === city.toLowerCase() && !usingGPS
                ? 'bg-primary-600 text-white shadow-md'
                : 'bg-white border border-slate-200 text-gray-700 hover:bg-slate-50'
            }`}
          >
            {city}
          </button>
        ))}
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        <Filter className="w-4 h-4 text-gray-400 flex-shrink-0 mr-1" />
        {CATEGORIES.map(cat => (
          <button
            key={cat.id}
            onClick={() => handleFilterCategory(cat.id)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
              activeCategory === cat.id
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Loading State */}
      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      )}

      {/* Results View */}
      {!loading && filteredAttractions.length > 0 && (
        <div className="space-y-8">
          {location && (
            <div className="card p-3 overflow-hidden shadow-md border-slate-200">
              <MapView
                center={[location.lat, location.lng]}
                zoom={12}
                height="380px"
                markers={markers}
              />
            </div>
          )}

          <div className="flex items-center justify-between">
            <h2 className="text-lg sm:text-xl font-black text-gray-900 tracking-tight">
              Found {filteredAttractions.length} Locations in {usingGPS ? 'Your Area' : destination}
            </h2>
            <span className="text-xs font-semibold text-gray-400">
              Photos & directions updated
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredAttractions.map((place) => (
              <PlaceCard key={place.placeId} place={place} type="attraction" />
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {!loading && searched && filteredAttractions.length === 0 && (
        <div className="card p-12 text-center text-gray-500 space-y-3">
          <Compass className="w-12 h-12 text-gray-300 mx-auto" />
          <h3 className="font-bold text-gray-800 text-lg">No attractions matched</h3>
          <p className="text-xs sm:text-sm text-gray-400 max-w-md mx-auto">
            Try adjusting your category filter or search for another popular travel hub.
          </p>
          <button
            onClick={() => handleFilterCategory('all')}
            className="btn-primary text-xs py-2 px-5 inline-flex items-center gap-1.5"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
};

export default Explore;
