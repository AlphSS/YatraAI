import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Hotel, ArrowLeft, ExternalLink } from 'lucide-react';

const HotelDetails = () => {
  const { id } = useParams();

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in text-center py-12">
      <Link to="/hotels" className="inline-flex items-center gap-1 text-xs font-bold text-gray-500 hover:text-primary-600 mb-4">
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Hotels
      </Link>

      <div className="card p-10 space-y-4">
        <div className="w-16 h-16 bg-primary-50 text-primary-600 rounded-3xl flex items-center justify-center mx-auto">
          <Hotel className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-black text-gray-900">Hotel Details & Booking</h2>
        <p className="text-xs text-gray-500 max-w-md mx-auto">
          Yatra AI connects directly with verified partner aggregators. Proceed below to view real-time availability and confirm your reservation.
        </p>
        <div className="pt-4">
          <a
            href={`https://www.google.com/maps/place/?q=place_id:${id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary py-3 px-8 text-sm font-bold inline-flex items-center gap-2"
          >
            <span>Open in Google Maps / Book</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default HotelDetails;
