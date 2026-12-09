import React, { useState, useEffect } from 'react';
import {
  Cloud, Sun, CloudRain, CloudLightning, CloudSnow, CloudFog,
  Wind, Droplets, Thermometer, MapPin, RefreshCw, Navigation,
  ChevronRight, Calendar, Compass, ArrowUp, ArrowDown
} from 'lucide-react';
import { getWeather } from '../services/weatherService';
import toast from 'react-hot-toast';

const POPULAR_WEATHER_CITIES = ['Goa', 'Manali', 'Jaipur', 'Kerala', 'New Delhi', 'Mumbai'];

// Get weather icon component and colors based on WMO code
const getWeatherMeta = (code) => {
  // Clear / Sunny
  if (code === 0 || code === 1) {
    return {
      icon: <Sun className="w-10 h-10 text-amber-400 animate-spin-slow" />,
      label: 'Sunny & Clear',
      gradient: 'from-amber-500/20 via-orange-500/10 to-transparent',
      border: 'border-amber-200/80',
      badge: 'bg-amber-100 text-amber-800',
      advice: 'Perfect sunny conditions for sightseeing, beach walks & exploration.',
    };
  }
  // Partly Cloudy / Overcast
  if (code === 2 || code === 3) {
    return {
      icon: <Cloud className="w-10 h-10 text-sky-400" />,
      label: code === 2 ? 'Partly Cloudy' : 'Overcast',
      gradient: 'from-sky-500/20 via-indigo-500/10 to-transparent',
      border: 'border-sky-200/80',
      badge: 'bg-sky-100 text-sky-800',
      advice: 'Mild, pleasant cloud cover. Great weather for walking tours.',
    };
  }
  // Fog
  if (code === 45 || code === 48) {
    return {
      icon: <CloudFog className="w-10 h-10 text-slate-400" />,
      label: 'Misty / Foggy',
      gradient: 'from-slate-500/20 via-gray-500/10 to-transparent',
      border: 'border-slate-200',
      badge: 'bg-slate-100 text-slate-800',
      advice: 'Reduced visibility in early morning. Plan mountain drives carefully.',
    };
  }
  // Rain / Showers
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) {
    return {
      icon: <CloudRain className="w-10 h-10 text-blue-500 animate-bounce-slow" />,
      label: 'Rain Showers',
      gradient: 'from-blue-600/20 via-cyan-500/10 to-transparent',
      border: 'border-blue-200/80',
      badge: 'bg-blue-100 text-blue-800',
      advice: 'Showers expected. Carry a compact umbrella or raincoat on your trip.',
    };
  }
  // Thunderstorm
  if (code >= 95) {
    return {
      icon: <CloudLightning className="w-10 h-10 text-purple-500" />,
      label: 'Thunderstorm',
      gradient: 'from-purple-600/25 via-indigo-600/10 to-transparent',
      border: 'border-purple-200',
      badge: 'bg-purple-100 text-purple-800',
      advice: 'Thunderstorm alert. Ideal time to enjoy indoor museums & cozy cafes.',
    };
  }
  // Snow
  if (code >= 71 && code <= 77) {
    return {
      icon: <CloudSnow className="w-10 h-10 text-teal-400" />,
      label: 'Snowfall',
      gradient: 'from-teal-500/20 via-sky-500/10 to-transparent',
      border: 'border-teal-200',
      badge: 'bg-teal-100 text-teal-800',
      advice: 'Freezing & snow. Pack thermal layers, heavy fleece, and insulated boots.',
    };
  }

  return {
    icon: <Cloud className="w-10 h-10 text-primary-400" />,
    label: 'Pleasant',
    gradient: 'from-primary-500/20 via-blue-500/10 to-transparent',
    border: 'border-primary-200',
    badge: 'bg-primary-100 text-primary-800',
    advice: 'Good weather conditions for travel.',
  };
};

const formatDayName = (dateStr) => {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return days[d.getDay()];
};

const WeatherCard = ({ city = 'Goa', lat, lng, onCityChange, variant = 'full' }) => {
  const [activeCity, setActiveCity] = useState(city);
  const [searchInput, setSearchInput] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [isUsingGPS, setIsUsingGPS] = useState(false);

  const fetchWeather = async (targetCity, targetLat = null, targetLng = null) => {
    setLoading(true);
    try {
      const params = targetLat && targetLng ? { lat: targetLat, lng: targetLng } : { city: targetCity };
      const res = await getWeather(params);
      if (res.data?.weather) {
        setWeather(res.data.weather);
        if (targetLat && targetLng && res.data.weather.location?.name) {
          setActiveCity(res.data.weather.location.name);
        }
      }
    } catch (err) {
      toast.error('Unable to fetch live weather.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    if (lat && lng) {
      setIsUsingGPS(true);
      fetchWeather(null, lat, lng);
    } else {
      setIsUsingGPS(false);
      fetchWeather(activeCity);
    }
  }, [activeCity, lat, lng]);

  const handleCitySelect = (c) => {
    setIsUsingGPS(false);
    setActiveCity(c);
    fetchWeather(c);
    if (onCityChange) onCityChange(c);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchInput.trim()) return;
    setIsUsingGPS(false);
    setActiveCity(searchInput.trim());
    fetchWeather(searchInput.trim());
    setSearchInput('');
  };

  const handleRefresh = () => {
    setRefreshing(true);
    if (lat && lng && isUsingGPS) {
      fetchWeather(null, lat, lng);
    } else {
      fetchWeather(activeCity);
    }
  };

  const meta = getWeatherMeta(weather?.current?.weatherCode);

  return (
    <div
      className={`card relative overflow-hidden transition-all duration-300 border shadow-lg ${meta.border} bg-white/95 backdrop-blur-md`}
    >
      {/* Background Ambient Glow */}
      <div className={`absolute inset-0 bg-gradient-to-br ${meta.gradient} pointer-events-none`} />

      <div className="relative z-10 p-5 sm:p-7 space-y-6">
        {/* Top Header Row: Destination Switcher & Status */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-primary-50 text-primary-600 flex items-center justify-center flex-shrink-0 shadow-sm border border-primary-100">
              <Compass className="w-5 h-5 text-primary-600" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-black text-lg sm:text-xl text-slate-900 tracking-tight">
                  {weather?.location?.name || activeCity}
                </h3>
                {weather?.location?.country && (
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    • {weather.location.country}
                  </span>
                )}
                {isUsingGPS && (
                  <span className="bg-emerald-50 text-emerald-700 text-[10px] font-extrabold px-2 py-0.5 rounded-full border border-emerald-200">
                    Live GPS
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                Real-time atmospheric forecast for your travels
              </p>
            </div>
          </div>

          {/* City Chips & Refresh Button */}
          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
              {POPULAR_WEATHER_CITIES.map((c) => (
                <button
                  key={c}
                  onClick={() => handleCitySelect(c)}
                  className={`text-xs font-bold px-3 py-1.5 rounded-xl transition-all whitespace-nowrap ${
                    activeCity.toLowerCase() === c.toLowerCase() && !isUsingGPS
                      ? 'bg-primary-600 text-white shadow-sm'
                      : 'bg-slate-100/80 text-slate-600 hover:bg-slate-200/80'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            <button
              onClick={handleRefresh}
              disabled={refreshing || loading}
              className="p-2 hover:bg-slate-100 rounded-xl text-slate-400 hover:text-primary-600 transition-colors ml-auto"
              title="Refresh weather"
              aria-label="Refresh live weather"
            >
              <RefreshCw className={`w-4 h-4 ${refreshing || loading ? 'animate-spin text-primary-600' : ''}`} />
            </button>
          </div>
        </div>

        {/* Loading Skeleton */}
        {loading && (
          <div className="animate-pulse space-y-4 py-2">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <div className="h-10 w-32 bg-slate-200 rounded-2xl" />
                <div className="h-4 w-48 bg-slate-200 rounded-lg" />
              </div>
              <div className="h-14 w-14 bg-slate-200 rounded-2xl" />
            </div>
            <div className="grid grid-cols-4 gap-3 pt-2">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-16 bg-slate-200 rounded-2xl" />
              ))}
            </div>
          </div>
        )}

        {/* Live Weather Metrics */}
        {!loading && weather?.current && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              {/* Primary Temp & Condition Banner */}
              <div className="md:col-span-2 flex items-center justify-between bg-gradient-to-r from-slate-50/90 to-white p-5 rounded-3xl border border-slate-100/80 shadow-sm">
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl sm:text-6xl font-black text-slate-900 tracking-tight">
                      {weather.current.temperature}°
                    </span>
                    <span className="text-xl sm:text-2xl font-bold text-slate-400">C</span>
                    {weather.forecast?.[0] && (
                      <span className="text-xs font-bold text-slate-500 ml-3 bg-slate-100 px-2.5 py-1 rounded-xl">
                        ↑ {weather.forecast[0].maxTemp}° / ↓ {weather.forecast[0].minTemp}°
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <span className={`text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider ${meta.badge}`}>
                      {weather.current.description || meta.label}
                    </span>
                    <span className="text-xs text-slate-500 font-medium">
                      Feels like {weather.current.temperature}°C
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-2 font-medium max-w-md">
                    💡 {meta.advice}
                  </p>
                </div>

                <div className="flex-shrink-0 p-3 bg-white rounded-2xl shadow-sm border border-slate-100">
                  {meta.icon}
                </div>
              </div>

              {/* Key Environmental Metrics */}
              <div className="grid grid-cols-3 gap-2.5">
                <div className="bg-slate-50/80 p-3 rounded-2xl border border-slate-100 flex flex-col items-center justify-center text-center">
                  <Wind className="w-4 h-4 text-sky-500 mb-1" />
                  <span className="text-[10px] uppercase font-bold text-slate-400">Wind</span>
                  <span className="font-extrabold text-sm text-slate-800 mt-0.5">
                    {weather.current.windspeed} <span className="text-[10px] text-slate-400">km/h</span>
                  </span>
                </div>

                <div className="bg-slate-50/80 p-3 rounded-2xl border border-slate-100 flex flex-col items-center justify-center text-center">
                  <Droplets className="w-4 h-4 text-blue-500 mb-1" />
                  <span className="text-[10px] uppercase font-bold text-slate-400">Humidity</span>
                  <span className="font-extrabold text-sm text-slate-800 mt-0.5">
                    {weather.current.humidity}%
                  </span>
                </div>

                <div className="bg-slate-50/80 p-3 rounded-2xl border border-slate-100 flex flex-col items-center justify-center text-center">
                  <CloudRain className="w-4 h-4 text-indigo-500 mb-1" />
                  <span className="text-[10px] uppercase font-bold text-slate-400">Rain Prob</span>
                  <span className="font-extrabold text-sm text-slate-800 mt-0.5">
                    {weather.forecast?.[0]?.precipitationProb || 0}%
                  </span>
                </div>
              </div>
            </div>

            {/* 5-Day Mini Horizon Forecast Strip */}
            {weather.forecast?.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-black uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-primary-500" /> 5-Day Weather Outlook
                  </span>
                  <span className="text-[11px] text-slate-400 font-medium">Optimal travel planning</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  {weather.forecast.map((f, i) => {
                    const dayMeta = getWeatherMeta(f.weatherCode);
                    return (
                      <div
                        key={f.date}
                        className="bg-white/80 p-3.5 rounded-2xl border border-slate-100/90 hover:border-primary-200 hover:shadow-md transition-all text-center flex flex-col items-center justify-between"
                      >
                        <span className="text-xs font-black text-slate-700">
                          {i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : formatDayName(f.date)}
                        </span>
                        <div className="my-2 transform hover:scale-110 transition-transform">
                          {React.cloneElement(dayMeta.icon, { className: 'w-7 h-7' })}
                        </div>
                        <div className="text-xs font-black text-slate-800">
                          {f.maxTemp}° <span className="text-slate-400 font-semibold text-[10px]">/ {f.minTemp}°</span>
                        </div>
                        <span className="text-[10px] text-slate-400 font-medium truncate max-w-full mt-1">
                          {dayMeta.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default WeatherCard;
