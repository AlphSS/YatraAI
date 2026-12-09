import React, { useState } from 'react';
import { MapPin, Star, Clock, ExternalLink, Heart, Navigation2 } from 'lucide-react';
import { addToWishlist } from '../services/wishlistService';
import { getContextualPlaceImage } from '../utils/imageHelper';
import toast from 'react-hot-toast';

const PlaceCard = ({ place, type = 'attraction', onSave }) => {
  const fallbackImg = getContextualPlaceImage(place.name, place.address, type);
  const [imgSrc, setImgSrc] = useState(place.photo || fallbackImg);
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    try {
      await addToWishlist({
        type,
        placeId: place.placeId,
        name: place.name,
        address: place.address,
        rating: place.rating,
        photo: imgSrc,
        mapsLink: place.mapsLink,
        location: place.location,
      });
      setSaved(true);
      toast.success('Saved to wishlist!');
      if (onSave) onSave(place);
    } catch (err) {
      if (err.response?.status === 409) {
        toast.error('Already in wishlist');
      } else {
        toast.error('Failed to save');
      }
    }
  };

  return (
    <div className="card overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group border-slate-200/90 flex flex-col justify-between">
      <div>
        {/* Photo with overlay */}
        <div className="relative w-full h-48 sm:h-52 overflow-hidden bg-slate-900">
          <img
            src={imgSrc}
            alt={place.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={() => {
              if (imgSrc !== fallbackImg) setImgSrc(fallbackImg);
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

          {/* Top category / status tag */}
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
            <span className="bg-black/50 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-white/20">
              {type}
            </span>
            {place.isOpen !== undefined && (
              <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full backdrop-blur-md border ${
                place.isOpen 
                  ? 'bg-emerald-950/70 text-emerald-300 border-emerald-500/40' 
                  : 'bg-rose-950/70 text-rose-300 border-rose-500/40'
              }`}>
                {place.isOpen ? 'Open Now' : 'Closed'}
              </span>
            )}
          </div>

          {/* Rating Badge on Image */}
          {place.rating && (
            <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-xl shadow-md flex items-center gap-1.5 text-xs font-bold text-slate-800">
              <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              <span>{place.rating}</span>
              {place.userRatingsTotal && (
                <span className="text-[10px] text-slate-400 font-medium">({place.userRatingsTotal.toLocaleString()})</span>
              )}
            </div>
          )}
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-5 space-y-2.5">
          <h3 className="font-bold text-gray-900 text-base sm:text-lg leading-snug group-hover:text-primary-600 transition-colors line-clamp-1">
            {place.name}
          </h3>

          {place.address && (
            <div className="flex items-start gap-1.5 text-xs text-gray-500">
              <MapPin className="w-3.5 h-3.5 text-primary-500 mt-0.5 flex-shrink-0" />
              <span className="line-clamp-2 leading-relaxed">{place.address}</span>
            </div>
          )}

          {place.priceLevel !== undefined && (
            <div className="text-xs font-semibold text-emerald-600">
              Price: {'₹'.repeat(place.priceLevel + 1)}
            </div>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="p-4 sm:p-5 pt-0 flex gap-2">
        {place.mapsLink ? (
          <a
            href={place.mapsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-1.5 btn-primary text-xs sm:text-sm py-2.5 font-bold shadow-sm"
          >
            <Navigation2 className="w-3.5 h-3.5" />
            <span>View on Maps</span>
          </a>
        ) : (
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.name + ' ' + (place.address || ''))}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-1.5 btn-primary text-xs sm:text-sm py-2.5 font-bold shadow-sm"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Directions</span>
          </a>
        )}
        <button
          onClick={handleSave}
          className={`flex items-center justify-center gap-1.5 btn-secondary text-sm py-2.5 px-3.5 transition-colors ${
            saved ? 'text-rose-500 bg-rose-50 border-rose-200' : 'hover:text-rose-500'
          }`}
          aria-label="Save to wishlist"
          title="Save to wishlist"
        >
          <Heart className={`w-4 h-4 ${saved ? 'fill-rose-500 text-rose-500' : ''}`} />
        </button>
      </div>
    </div>
  );
};

export default PlaceCard;
