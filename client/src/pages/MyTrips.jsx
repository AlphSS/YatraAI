import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Plus, MapPin } from 'lucide-react';
import { getTrips } from '../services/tripService';
import TripCard from '../components/TripCard';
import SkeletonCard from '../components/SkeletonCard';
import EmptyState from '../components/EmptyState';

const MyTrips = () => {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrips = async () => {
      try {
        const res = await getTrips({ limit: 20 });
        setTrips(res.data.trips || []);
      } catch (err) {
        console.error('Failed to load trips', err);
      } finally {
        setLoading(false);
      }
    };
    fetchTrips();
  }, []);

  const handleDelete = (id) => {
    setTrips(prev => prev.filter(t => t._id !== id));
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">My Journeys</h1>
          <p className="text-xs sm:text-sm text-gray-500">Review, manage, and download all your planned travel itineraries</p>
        </div>
        <Link to="/plan-trip" className="btn-primary py-2.5 px-5 text-xs sm:text-sm font-bold inline-flex items-center gap-2 self-start">
          <Plus className="w-4 h-4" /> Plan New Trip
        </Link>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : trips.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {trips.map(trip => (
            <TripCard key={trip._id} trip={trip} onDelete={handleDelete} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Briefcase}
          title="No itineraries saved yet"
          description="Create your first AI-tailored journey with personalized day plans, hotels, and maps."
          actionLabel="Plan a Trip Now"
          actionPath="/plan-trip"
        />
      )}
    </div>
  );
};

export default MyTrips;
