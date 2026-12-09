import React, { useState } from 'react';
import { Gem, Search, MapPin, Sparkles } from 'lucide-react';
import { getHiddenGems } from '../services/aiService';
import LoadingSpinner from '../components/LoadingSpinner';
import toast from 'react-hot-toast';

const HiddenGems = () => {
  const [destination, setDestination] = useState('Goa');
  const [gems, setGems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = async (e) => {
    e?.preventDefault();
    if (!destination.trim()) return;
    setLoading(true);
    setSearched(true);
    try {
      const res = await getHiddenGems({ destination, interests: ['Heritage', 'Nature', 'Offbeat'] });
      setGems(res.data.gems || []);
    } catch (err) {
      toast.error('Failed to discover hidden gems.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">AI Hidden Gems</h1>
        <p className="text-xs sm:text-sm text-gray-500">Discover offbeat spots, serene view points, and local secrets curated by Gemini AI</p>
      </div>

      <form onSubmit={handleSearch} className="card p-4 sm:p-5 flex gap-3">
        <div className="relative flex-1">
          <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Destination (e.g. Hampi, Munnar, Goa)..."
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="input-field pl-10 text-sm py-2.5"
          />
        </div>
        <button type="submit" disabled={loading} className="btn-primary py-2.5 px-6 text-xs sm:text-sm font-bold flex items-center gap-1.5 bg-pink-600 hover:bg-pink-700">
          <Sparkles className="w-4 h-4" /> <span>Find Gems</span>
        </button>
      </form>

      {loading && (
        <div className="flex justify-center py-20">
          <LoadingSpinner size="lg" />
        </div>
      )}

      {!loading && gems.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {gems.map((gem, idx) => (
            <div key={idx} className="card p-6 border-l-4 border-l-pink-500 space-y-3 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-pink-50 text-pink-600 flex items-center justify-center">
                  <Gem className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-base text-gray-900 leading-tight">{gem.name}</h3>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">{gem.description}</p>
              {gem.whyVisit && (
                <div className="p-2.5 bg-pink-50/50 rounded-xl text-xs text-pink-900 font-medium">
                  ✨ {gem.whyVisit}
                </div>
              )}
              <div className="text-[11px] text-gray-400 flex flex-wrap gap-2 pt-1">
                {gem.bestTime && <span>🕐 Best: {gem.bestTime}</span>}
                {gem.safetyInfo && <span>🛡️ {gem.safetyInfo}</span>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HiddenGems;
