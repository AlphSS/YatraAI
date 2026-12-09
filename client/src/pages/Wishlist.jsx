import React, { useState, useEffect } from 'react';
import { Heart, Trash2, ExternalLink } from 'lucide-react';
import { getWishlist, removeFromWishlist } from '../services/wishlistService';
import SkeletonCard from '../components/SkeletonCard';
import EmptyState from '../components/EmptyState';
import toast from 'react-hot-toast';

const Wishlist = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchWishlist = async () => {
    try {
      const res = await getWishlist();
      setItems(res.data.wishlist || []);
    } catch (err) {
      toast.error('Failed to load wishlist');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  const handleRemove = async (id) => {
    try {
      await removeFromWishlist(id);
      setItems(prev => prev.filter(i => i._id !== id));
      toast.success('Removed from wishlist');
    } catch (err) {
      toast.error('Could not remove item');
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">Saved Wishlist & Places</h1>
        <p className="text-xs sm:text-sm text-gray-500">Bookmark hotels, restaurants, and attractions to include in future itineraries</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : items.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <div key={item._id} className="card p-6 space-y-3 relative group hover:shadow-lg transition-shadow">
              <span className="text-[10px] font-black uppercase text-primary-600 bg-primary-50 px-2 py-0.5 rounded-full">
                {item.type}
              </span>
              <h3 className="font-bold text-base text-gray-900">{item.name}</h3>
              {item.address && <p className="text-xs text-gray-500 line-clamp-2">📍 {item.address}</p>}

              <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                {item.mapsLink && (
                  <a
                    href={item.mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-primary-600 hover:underline inline-flex items-center gap-1"
                  >
                    <span>View Location</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                <button
                  onClick={() => handleRemove(item._id)}
                  className="p-1.5 text-gray-400 hover:text-red-500 rounded-lg hover:bg-red-50 transition-colors ml-auto"
                  aria-label="Remove item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Heart}
          title="Your wishlist is empty"
          description="Save hotels, restaurants, and attractions while exploring destinations."
          actionLabel="Explore Attractions"
          actionPath="/explore"
        />
      )}
    </div>
  );
};

export default Wishlist;
