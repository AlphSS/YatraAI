import React from 'react';
import { MapPin, Calendar, Users, DollarSign, ArrowRight, Trash2, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { deleteTrip } from '../services/tripService';
import { getDestinationImage } from '../utils/imageHelper';
import toast from 'react-hot-toast';

const TripCard = ({ trip, onDelete }) => {
  const navigate = useNavigate();

  const handleDelete = async (e) => {
    e.stopPropagation();
    if (!window.confirm('Are you sure you want to delete this trip?')) return;
    try {
      await deleteTrip(trip._id);
      toast.success('Trip deleted');
      if (onDelete) onDelete(trip._id);
    } catch (err) {
      toast.error('Failed to delete trip');
    }
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  const destImg = getDestinationImage(trip.destination);

  return (
    <div
      className="card overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer group border-slate-200/90"
      onClick={() => navigate(`/trip/${trip._id}`)}
    >
      {/* Destination Image Banner */}
      <div className="relative h-44 sm:h-48 w-full overflow-hidden bg-slate-900">
        <img
          src={destImg}
          alt={trip.destination}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1506461883276-594a12b11cf3?auto=format&fit=crop&w=800&q=80';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent" />
        
        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
          <span className="inline-flex items-center gap-1 bg-black/50 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1 rounded-full border border-white/20">
            <Sparkles className="w-3 h-3 text-amber-300" />
            {trip.numberOfDays || 1} Days
          </span>
          <button
            onClick={handleDelete}
            className="p-2 bg-black/40 hover:bg-red-600/90 backdrop-blur-md text-white rounded-xl transition-colors border border-white/20"
            aria-label="Delete trip"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Bottom Destination Title */}
        <div className="absolute bottom-3 left-3 right-3">
          <h3 className="font-black text-white text-xl sm:text-2xl tracking-tight leading-none drop-shadow-md">
            {trip.destination}
          </h3>
          <div className="flex items-center gap-1.5 text-slate-200 text-xs mt-1 drop-shadow">
            <MapPin className="w-3.5 h-3.5 text-primary-400" />
            <span>From {trip.source}</span>
          </div>
        </div>
      </div>

      {/* Card Details */}
      <div className="p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-3 gap-2 bg-slate-50/80 p-3 rounded-2xl border border-slate-100 text-xs">
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-400 font-semibold uppercase">Dates</span>
            <span className="font-bold text-slate-800 truncate">{formatDate(trip.startDate)}</span>
          </div>
          <div className="flex flex-col border-x border-slate-200 px-2">
            <span className="text-[10px] text-slate-400 font-semibold uppercase">Guests</span>
            <span className="font-bold text-slate-800">{trip.travelers} Guests</span>
          </div>
          <div className="flex flex-col pl-1">
            <span className="text-[10px] text-slate-400 font-semibold uppercase">Budget</span>
            <span className="font-bold text-emerald-600">{trip.currency} {trip.budget?.toLocaleString()}</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-1">
          {trip.travelStyle ? (
            <span className="badge bg-primary-50 text-primary-700 font-bold text-xs py-1 px-3">
              {trip.travelStyle}
            </span>
          ) : <div />}
          <div className="flex items-center gap-1 text-primary-600 group-hover:text-primary-700 text-xs sm:text-sm font-bold">
            <span>View Itinerary</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TripCard;
