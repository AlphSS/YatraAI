import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Map, Hotel, Utensils, Plane, Train, Gem, Bot, AlertTriangle,
  Plus, Briefcase, ArrowRight, Compass, Heart, Sparkles,
  Calendar, Users, DollarSign, MapPin, ShieldAlert, CheckCircle2,
  TrendingUp, Navigation, Shield, CloudSun, Luggage,
  Sun, Cloud, CloudRain, CloudLightning, CloudSnow, Wind, Droplets
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getTrips } from '../services/tripService';
import { getWeather } from '../services/weatherService';
import useGeolocation from '../hooks/useGeolocation';
import TripCard from '../components/TripCard';
import LoadingSpinner from '../components/LoadingSpinner';

const quickActions = [
  { label: 'Plan Trip', icon: Map, path: '/plan-trip', color: 'from-primary-500 to-primary-600' },
  { label: 'Hotels', icon: Hotel, path: '/hotels', color: 'from-purple-500 to-purple-600' },
  { label: 'Restaurants', icon: Utensils, path: '/restaurants', color: 'from-amber-500 to-orange-500' },
  { label: 'Explore', icon: Compass, path: '/explore', color: 'from-teal-500 to-emerald-600' },
  { label: 'Flights', icon: Plane, path: '/flights', color: 'from-sky-500 to-blue-600' },
  { label: 'Trains', icon: Train, path: '/trains', color: 'from-emerald-600 to-teal-700' },
  { label: 'Hidden Gems', icon: Gem, path: '/hidden-gems', color: 'from-pink-500 to-rose-600' },
  { label: 'Emergency', icon: AlertTriangle, path: '/emergency', color: 'from-red-500 to-red-600' },
];

const trendingDestinations = [
  {
    name: 'Goa',
    state: 'Coastal Paradise',
    tag: 'Trending Beach',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80',
    description: 'Golden beaches, vibrant nightlife, Portuguese architecture, and coastal seafood.',
    days: '4 Days',
    budget: '₹22,000',
  },
  {
    name: 'Manali',
    state: 'Himachal Pradesh',
    tag: 'Snow Peaks',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80',
    description: 'Majestic Solang valley snow, pine forests, Rohtang pass, and cozy riverside cafes.',
    days: '5 Days',
    budget: '₹26,000',
  },
  {
    name: 'Jaipur',
    state: 'Rajasthan',
    tag: 'Royal Heritage',
    image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80',
    description: 'Amber fort, Hawa Mahal, opulent palaces, vibrant bazaars, and Rajasthani thali.',
    days: '3 Days',
    budget: '₹18,000',
  },
  {
    name: 'Kerala',
    state: 'God’s Own Country',
    tag: 'Serene Backwaters',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80',
    description: 'Alleppey houseboats, Munnar tea gardens, spice plantations, and Ayurvedic wellness.',
    days: '6 Days',
    budget: '₹34,000',
  },
  {
    name: 'Ladakh',
    state: 'High Himalayan Desert',
    tag: 'Epic Adventure',
    image: 'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=800&q=80',
    description: 'Pangong Tso lake, dramatic Khardung La passes, Buddhist stupas, and stark valleys.',
    days: '7 Days',
    budget: '₹42,000',
  },
  {
    name: 'Varanasi',
    state: 'Uttar Pradesh',
    tag: 'Spiritual Wonder',
    image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80',
    description: 'Ancient Ganga aarti, dawn boat rides, silk weavers, and millenia of living heritage.',
    days: '3 Days',
    budget: '₹15,000',
  },
];

const travelCollections = [
  {
    title: 'Himalayan Treks & Alpine Escapes',
    subtitle: 'Crisp mountain air, scenic trails & snow ridges',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
    dest: 'Manali',
  },
  {
    title: 'Sun, Sand & Coastal Retreats',
    subtitle: 'Tropical coconut shores & endless azure waves',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    dest: 'Goa',
  },
  {
    title: 'Grand Forts & Royal Palaces',
    subtitle: 'Witness dynasties, chivalry & timeless architecture',
    image: 'https://images.unsplash.com/photo-1585136917228-569d659d4c20?auto=format&fit=crop&w=800&q=80',
    dest: 'Jaipur',
  },
  {
    title: 'Sacred Trails & Spiritual Peace',
    subtitle: 'Centuries-old chants, holy rivers & quiet sanctums',
    image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80',
    dest: 'Varanasi',
  },
];

const getWeatherIcon = (code) => {
  if (code === 0 || code === 1) return <Sun className="w-8 h-8 text-amber-300 animate-spin-slow" />;
  if (code === 2 || code === 3) return <Cloud className="w-8 h-8 text-sky-200" />;
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return <CloudRain className="w-8 h-8 text-blue-200 animate-bounce-slow" />;
  if (code >= 95) return <CloudLightning className="w-8 h-8 text-purple-200" />;
  if (code >= 71 && code <= 77) return <CloudSnow className="w-8 h-8 text-teal-200" />;
  return <Sun className="w-8 h-8 text-amber-300" />;
};

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [recentTrips, setRecentTrips] = useState([]);
  const [tripsLoading, setTripsLoading] = useState(true);
  const [quickSearch, setQuickSearch] = useState({ from: '', to: '' });

  // Current GPS Location and Live Weather inside Banner
  const { coordinates: userCoords } = useGeolocation();
  const [currentLocationWeather, setCurrentLocationWeather] = useState(null);
  const [weatherLoading, setWeatherLoading] = useState(true);

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  };

  useEffect(() => {
    const fetchTrips = async () => {
      try {
        const res = await getTrips({ limit: 4 });
        setRecentTrips(res.data.trips || []);
      } catch (err) {
        console.error('Failed to fetch trips', err);
      } finally {
        setTripsLoading(false);
      }
    };
    fetchTrips();
  }, []);

  // Fetch Live Weather for user's Current Location
  useEffect(() => {
    const fetchCurrentWeather = async () => {
      try {
        setWeatherLoading(true);
        let params = {};
        if (userCoords?.latitude && userCoords?.longitude) {
          params = { lat: userCoords.latitude, lng: userCoords.longitude };
        } else {
          params = { city: 'Pune' }; // Clean fallback location while GPS is acquiring
        }
        const res = await getWeather(params);
        if (res.data?.weather) {
          setCurrentLocationWeather(res.data.weather);
        }
      } catch (err) {
        console.warn('Weather fetch warning', err);
      } finally {
        setWeatherLoading(false);
      }
    };

    fetchCurrentWeather();
  }, [userCoords?.latitude, userCoords?.longitude]);

  const handleTripDelete = (id) => {
    setRecentTrips(prev => prev.filter(t => t._id !== id));
  };

  const handleQuickPlan = (e) => {
    e.preventDefault();
    if (quickSearch.from || quickSearch.to) {
      navigate('/plan-trip', { state: { initialSource: quickSearch.from, initialDestination: quickSearch.to } });
    } else {
      navigate('/plan-trip');
    }
  };

  const handleDestinationClick = (destName) => {
    navigate('/plan-trip', { state: { initialDestination: destName } });
  };

  return (
    <div className="space-y-10 animate-fade-in max-w-7xl mx-auto pb-24">
      {/* 1. Welcome Hero Banner with Scenic Travel Wallpaper & LIVE CURRENT LOCATION WEATHER */}
      <div
        className="rounded-3xl p-6 sm:p-10 lg:p-12 text-white relative overflow-hidden shadow-2xl bg-cover bg-center border border-white/10"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(15, 23, 42, 0.90) 0%, rgba(30, 58, 138, 0.78) 50%, rgba(15, 23, 42, 0.65) 100%), url('https://images.unsplash.com/photo-1506461883276-594a12b11cf3?auto=format&fit=crop&w=2000&q=85')`,
        }}
      >
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          {/* Left Column: Greeting & Description */}
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 bg-white/20 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold backdrop-blur-md mb-3 border border-white/20">
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Yatra AI Intelligent Travel Engine</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight mb-3 drop-shadow-md">
              {greeting()}, {user?.name?.split(' ')[0] || 'Traveler'}!
            </h1>
            <p className="text-white/90 text-sm sm:text-base font-medium leading-relaxed drop-shadow">
              Where will your next journey take you? Generate an optimized itinerary with custom stays, dining, and maps.
            </p>
          </div>

          {/* Right Column: Seamless Frosted-Glass Live Weather for Current Location */}
          <div className="flex-shrink-0">
            <div className="bg-white/15 backdrop-blur-md border border-white/25 rounded-3xl p-5 shadow-2xl text-white min-w-[280px] sm:min-w-[320px]">
              {/* Header: GPS city name + Live pulse indicator */}
              <div className="flex items-center justify-between text-xs font-bold text-white/90 mb-2.5">
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-amber-300" />
                  <span className="truncate font-extrabold max-w-[160px]">
                    {currentLocationWeather?.location?.name || 'Your Location'}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 bg-emerald-500/30 text-emerald-200 border border-emerald-400/30 text-[10px] px-2.5 py-0.5 rounded-full font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Live Weather
                </span>
              </div>

              {/* Temperature & Condition details */}
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl sm:text-5xl font-black tracking-tight">
                      {currentLocationWeather ? `${currentLocationWeather.current?.temperature}°` : '--°'}
                    </span>
                    <span className="text-lg font-bold text-white/70">C</span>
                    {currentLocationWeather?.forecast?.[0] && (
                      <span className="text-xs font-semibold text-white/80 ml-2">
                        ↑ {currentLocationWeather.forecast[0].maxTemp}° / ↓ {currentLocationWeather.forecast[0].minTemp}°
                      </span>
                    )}
                  </div>
                  <div className="text-xs font-semibold text-white/90 mt-1">
                    {currentLocationWeather?.current?.description || 'Fetching local weather...'}
                  </div>
                </div>

                <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center backdrop-blur-sm border border-white/20 shadow-sm flex-shrink-0">
                  {getWeatherIcon(currentLocationWeather?.current?.weatherCode)}
                </div>
              </div>

              {/* Mini Atmospheric Metrics */}
              <div className="grid grid-cols-3 gap-2 mt-3.5 pt-3 border-t border-white/15 text-[11px] font-semibold text-white/80">
                <div>
                  <span className="text-[9px] uppercase block text-white/60">Wind</span>
                  <span>{currentLocationWeather?.current?.windspeed ? `${currentLocationWeather.current.windspeed} km/h` : '--'}</span>
                </div>
                <div>
                  <span className="text-[9px] uppercase block text-white/60">Humidity</span>
                  <span>{currentLocationWeather?.current?.humidity ? `${currentLocationWeather.current.humidity}%` : '--'}</span>
                </div>
                <div>
                  <span className="text-[9px] uppercase block text-white/60">Rain Prob</span>
                  <span>{currentLocationWeather?.forecast?.[0]?.precipitationProb ? `${currentLocationWeather.forecast[0].precipitationProb}%` : '0%'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Search Bar with Larger Inputs */}
        <form onSubmit={handleQuickPlan} className="relative z-10 mt-8 p-3.5 bg-white/15 backdrop-blur-md rounded-2xl border border-white/20 shadow-lg">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/80" />
              <input
                type="text"
                placeholder={`Origin (e.g. ${currentLocationWeather?.location?.name || 'New Delhi'})`}
                value={quickSearch.from}
                onChange={(e) => setQuickSearch({ ...quickSearch, from: e.target.value })}
                className="w-full bg-white/20 text-white placeholder-white/80 text-sm sm:text-base pl-12 pr-4 py-3.5 rounded-xl border border-white/20 focus:outline-none focus:ring-2 focus:ring-white/50 font-medium"
              />
            </div>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/80" />
              <input
                type="text"
                placeholder="Destination (e.g. Goa, Manali, Jaipur)"
                value={quickSearch.to}
                onChange={(e) => setQuickSearch({ ...quickSearch, to: e.target.value })}
                className="w-full bg-white/20 text-white placeholder-white/80 text-sm sm:text-base pl-12 pr-4 py-3.5 rounded-xl border border-white/20 focus:outline-none focus:ring-2 focus:ring-white/50 font-medium"
              />
            </div>
            <button
              type="submit"
              className="bg-white text-primary-900 font-extrabold text-sm sm:text-base py-3.5 px-6 rounded-xl hover:bg-slate-100 transition-colors flex items-center justify-center gap-2 shadow-md hover:scale-[1.02]"
            >
              <span>Generate AI Plan</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </form>
      </div>

      {/* 2. Quick Action Hub - Elevated Tiles */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-black text-gray-900 tracking-tight">Quick Actions & Services</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4">
          {quickActions.map(({ label, icon: Icon, path, color }) => (
            <Link
              key={path}
              to={path}
              className="card p-4 sm:p-5 text-center hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 group border-gray-200/80"
            >
              <div className={`w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center text-white shadow-lg mb-2.5 group-hover:scale-110 transition-transform`}>
                <Icon className="w-7 h-7" />
              </div>
              <span className="text-xs sm:text-sm font-extrabold text-gray-800 block leading-tight">{label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* 3. Trending Travel Destinations Section */}
      <div>
        <div className="flex items-center justify-between mb-5">
          <div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary-600" />
              <h2 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight">
                Trending Travel Destinations
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
              Handpicked iconic locations in India with authentic stays, dining, and sights
            </p>
          </div>
          <Link
            to="/explore"
            className="text-xs sm:text-sm font-bold text-primary-600 hover:underline flex items-center gap-1"
          >
            <span>Explore All</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {trendingDestinations.map((item) => (
            <div
              key={item.name}
              onClick={() => handleDestinationClick(item.name)}
              className="card overflow-hidden hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 group cursor-pointer border-slate-200 flex flex-col justify-between"
            >
              <div>
                {/* Photo with Overlay */}
                <div className="relative h-52 sm:h-56 w-full overflow-hidden bg-slate-900">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent" />

                  {/* Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="bg-black/60 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1 rounded-full border border-white/20">
                      {item.tag}
                    </span>
                    <span className="bg-emerald-600/90 backdrop-blur-md text-white text-[11px] font-bold px-2.5 py-1 rounded-full">
                      {item.days}
                    </span>
                  </div>

                  {/* Destination Title on photo */}
                  <div className="absolute bottom-3 left-4 right-4">
                    <h3 className="text-2xl font-black text-white tracking-tight drop-shadow-md">
                      {item.name}
                    </h3>
                    <p className="text-xs text-slate-200 font-medium drop-shadow flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-primary-400" />
                      <span>{item.state}</span>
                    </p>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-5 space-y-3">
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed line-clamp-2">
                    {item.description}
                  </p>
                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                    <span className="text-gray-400 font-medium">Estimated Cost</span>
                    <span className="font-extrabold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg">
                      From {item.budget}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-5 pt-0">
                <button
                  type="button"
                  className="w-full btn-primary text-xs sm:text-sm py-2.5 font-bold flex items-center justify-center gap-2 group-hover:bg-primary-700 shadow-sm"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Plan Trip to {item.name}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Travel Inspiration Collections */}
      <div>
        <div className="mb-4">
          <h2 className="text-xl font-black text-gray-900 tracking-tight">Curated Travel Collections</h2>
          <p className="text-xs sm:text-sm text-gray-500">Pick your travel style and let AI architect the journey</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {travelCollections.map((col) => (
            <div
              key={col.title}
              onClick={() => handleDestinationClick(col.dest)}
              className="card overflow-hidden group cursor-pointer relative h-48 sm:h-52 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <img
                src={col.image}
                alt={col.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <span className="text-[10px] uppercase font-black tracking-widest text-teal-300">Experience</span>
                <h3 className="font-bold text-white text-base leading-tight mt-1 group-hover:text-amber-300 transition-colors">
                  {col.title}
                </h3>
                <p className="text-[11px] text-slate-300 mt-1 line-clamp-1">{col.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 5. Main Content Grid: Recent Trips + Right Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Recent Trips */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-black text-gray-900 tracking-tight">Your Recent Travel Plans</h2>
              <p className="text-xs sm:text-sm text-gray-500">Access and edit your AI itineraries</p>
            </div>
            <Link to="/my-trips" className="text-xs sm:text-sm font-bold text-primary-600 hover:underline flex items-center gap-1">
              <span>View All Trips</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {tripsLoading ? (
            <div className="flex justify-center py-16">
              <LoadingSpinner size="lg" />
            </div>
          ) : recentTrips.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {recentTrips.map(trip => (
                <TripCard key={trip._id} trip={trip} onDelete={handleTripDelete} />
              ))}
            </div>
          ) : (
            <div className="card p-12 text-center border-dashed border-2 border-gray-300 space-y-3">
              <Briefcase className="w-14 h-14 text-gray-300 mx-auto" />
              <h3 className="font-bold text-gray-800 text-lg">No trips planned yet</h3>
              <p className="text-xs sm:text-sm text-gray-400 max-w-sm mx-auto">
                Ready to explore? Create your first AI-generated itinerary tailored to your budget and travel preferences.
              </p>
              <Link to="/plan-trip" className="btn-primary text-sm py-3 px-6 inline-flex items-center gap-2 shadow-md">
                <Plus className="w-4 h-4" /> Plan First Journey
              </Link>
            </div>
          )}
        </div>

        {/* Right 1 Col: Emergency Shield & Travel Readiness */}
        <div className="space-y-6">
          {/* Emergency Shield Card */}
          <div className="card p-6 border-red-200 bg-red-50/50 space-y-3">
            <div className="flex items-start gap-3.5">
              <div className="w-12 h-12 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-base text-gray-900 leading-tight">Yatra Emergency Shield</h4>
                <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                  Instant one-tap SOS GPS broadcast to police, nearby hospitals, and your trusted contacts.
                </p>
              </div>
            </div>
            <div className="pt-2 flex gap-2">
              <Link to="/emergency" className="btn-secondary text-xs sm:text-sm py-2.5 flex-1 text-center bg-white border-red-200 text-red-700 hover:bg-red-50 font-bold">
                Emergency Center
              </Link>
              <Link to="/trusted-contacts" className="btn-secondary text-xs sm:text-sm py-2.5 flex-1 text-center bg-white border-gray-200 text-gray-700 font-bold">
                Trusted Contacts
              </Link>
            </div>
          </div>

          {/* Travel Readiness Card */}
          <div className="card p-6 border-slate-200 bg-gradient-to-br from-slate-50 to-white space-y-3">
            <div className="flex items-start gap-3.5">
              <div className="w-12 h-12 bg-teal-100 text-teal-700 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm">
                <Luggage className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-base text-gray-900 leading-tight">Travel Packing & Safety</h4>
                <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                  Tailored packing suggestions, currency converters, and local safety protocols.
                </p>
              </div>
            </div>
            <div className="pt-2">
              <Link to="/plan-trip" className="w-full btn-secondary text-xs sm:text-sm py-2.5 block text-center border-slate-200 text-slate-700 hover:bg-slate-50 font-bold">
                Custom Packing List
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
