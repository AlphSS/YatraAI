import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  MapPin, Calendar, Users, DollarSign, Sparkles, ChevronDown,
  Plane, Train, Car, Bike, Bus, Hotel, Utensils, Heart, Mountain,
  Waves, Camera, ShoppingBag, Music, Leaf, Building, Star, Check
} from 'lucide-react';
import { generateTripPlan } from '../services/aiService';
import { createTrip } from '../services/tripService';
import { useTrip } from '../context/TripContext';
import LoadingSpinner from '../components/LoadingSpinner';
import toast from 'react-hot-toast';

const travelStyles = [
  'Adventure', 'Relaxation', 'Family', 'Romantic', 'Solo',
  'Business', 'Backpacking', 'Luxury', 'Nature', 'Spiritual', 'Food & Culture'
];

const availableInterests = [
  'Adventure Sports', 'Beaches', 'Mountains & Trekking', 'Historical Forts',
  'Temples & Heritage', 'Wildlife & Safari', 'Shopping & Bazaars',
  'Nightlife & Clubs', 'Street Food', 'Photography', 'Art & Museums'
];

const transportOptions = ['Flight', 'Train', 'Bus', 'Rental Car', 'Bike', 'Public Transport'];
const hotelCategories = ['Budget / Hostel', '3 Star Hotel', '4 Star Hotel', '5 Star Luxury', 'Boutique Resort'];
const foodCategories = ['All Cuisines', 'Local Regional', 'Vegetarian', 'Vegan', 'Street Food & Cafes'];
const currencyList = ['INR', 'USD', 'EUR', 'GBP', 'AED', 'SGD'];

const PlanTrip = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { setGeneratedItinerary, setTripPlanningData } = useTrip();

  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);

  const [formData, setFormData] = useState({
    source: location.state?.initialSource || '',
    destination: location.state?.initialDestination || '',
    startDate: '',
    endDate: '',
    numberOfDays: 3,
    travelers: 2,
    budget: 35000,
    currency: 'INR',
    travelStyle: 'Relaxation',
    interests: ['Beaches', 'Street Food'],
    transportPreference: 'Flight',
    hotelPreference: '4 Star Hotel',
    foodPreference: 'Local Regional',
  });

  const loadingSteps = [
    'Analyzing destination geographic landmarks...',
    'Curating verified morning, afternoon & evening activities...',
    'Selecting recommended dining & stay recommendations...',
    'Optimizing route transit times & daily schedule...',
    'Compiling safety tips, packing guide & hidden gems...',
  ];

  const updateField = (k, v) => setFormData(p => ({ ...p, [k]: v }));

  const toggleInterest = (item) => {
    if (formData.interests.includes(item)) {
      updateField('interests', formData.interests.filter(i => i !== item));
    } else {
      updateField('interests', [...formData.interests, item]);
    }
  };

  const handleDatesChange = (field, val) => {
    const updated = { ...formData, [field]: val };
    if (updated.startDate && updated.endDate) {
      const diff = Math.ceil((new Date(updated.endDate) - new Date(updated.startDate)) / (1000 * 60 * 60 * 24));
      if (diff > 0) updated.numberOfDays = diff;
    }
    setFormData(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.source || !formData.destination) {
      toast.error('Please specify both origin and destination');
      return;
    }
    if (!formData.startDate || !formData.endDate) {
      toast.error('Please select travel start and end dates');
      return;
    }
    if (new Date(formData.endDate) <= new Date(formData.startDate)) {
      toast.error('End date must be after start date');
      return;
    }

    setLoading(true);
    const interval = setInterval(() => {
      setLoadingStep(s => (s < loadingSteps.length - 1 ? s + 1 : s));
    }, 2500);

    try {
      const res = await generateTripPlan(formData);
      const itinerary = res.data.itinerary;

      setGeneratedItinerary(itinerary);
      setTripPlanningData(formData);

      // Persist to database
      const tripRes = await createTrip({
        ...formData,
        itinerary,
        estimatedCost: itinerary.totalEstimatedCost || formData.budget,
      });

      clearInterval(interval);
      toast.success('Your AI Itinerary is ready!');
      navigate(`/trip/${tripRes.data.trip._id}`);
    } catch (err) {
      clearInterval(interval);
      if (err.response?.status === 429) {
        toast.error('AI quota limit reached. Please retry in a few moments.');
      } else {
        toast.error(err.response?.data?.message || 'Failed to generate itinerary. Please try again.');
      }
    } finally {
      setLoading(false);
      setLoadingStep(0);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center p-4">
        <div className="card max-w-md w-full p-8 text-center border-primary-100 shadow-2xl">
          <div className="w-16 h-16 bg-gradient-to-tr from-primary-600 to-secondary-500 rounded-3xl flex items-center justify-center mx-auto mb-6 text-white shadow-lg animate-bounce-slow">
            <Sparkles className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-black text-gray-900 mb-2">Yatra AI is Crafting Your Trip</h3>
          <p className="text-xs text-gray-500 mb-6">Designing personalized day-by-day plan for {formData.destination}...</p>

          <div className="space-y-3 text-left mb-6">
            {loadingSteps.map((step, i) => (
              <div key={i} className={`flex items-center gap-2.5 text-xs transition-all duration-300 ${
                i < loadingStep ? 'text-teal-600 font-semibold' : i === loadingStep ? 'text-primary-600 font-bold' : 'text-gray-300'
              }`}>
                <div className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] ${
                  i < loadingStep ? 'bg-teal-500 text-white' : i === loadingStep ? 'border-2 border-primary-600 animate-spin' : 'bg-gray-100'
                }`}>
                  {i < loadingStep ? '✓' : ''}
                </div>
                <span>{step}</span>
              </div>
            ))}
          </div>

          <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary-600 to-secondary-500 transition-all duration-700 rounded-full"
              style={{ width: `${((loadingStep + 1) / loadingSteps.length) * 100}%` }}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto animate-fade-in space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">AI Trip Planner</h1>
          <p className="text-xs sm:text-sm text-gray-500">Provide your travel details and Gemini AI will formulate an optimized itinerary</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Origin, Destination & Dates */}
        <div className="card p-6 sm:p-8 space-y-4">
          <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wider flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary-600" /> 1. Route & Schedule
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="label">Origin / Source City *</label>
              <input
                type="text"
                placeholder="e.g. New Delhi, Mumbai"
                value={formData.source}
                onChange={(e) => updateField('source', e.target.value)}
                className="input-field text-sm"
                required
              />
            </div>
            <div>
              <label className="label">Destination City / Region *</label>
              <input
                type="text"
                placeholder="e.g. Goa, Jaipur, Manali"
                value={formData.destination}
                onChange={(e) => updateField('destination', e.target.value)}
                className="input-field text-sm"
                required
              />
            </div>
            <div>
              <label className="label">Start Date *</label>
              <input
                type="date"
                min={new Date().toISOString().split('T')[0]}
                value={formData.startDate}
                onChange={(e) => handleDatesChange('startDate', e.target.value)}
                className="input-field text-sm"
                required
              />
            </div>
            <div>
              <label className="label">End Date *</label>
              <input
                type="date"
                min={formData.startDate || new Date().toISOString().split('T')[0]}
                value={formData.endDate}
                onChange={(e) => handleDatesChange('endDate', e.target.value)}
                className="input-field text-sm"
                required
              />
            </div>
          </div>
        </div>

        {/* Travelers, Budget & Style */}
        <div className="card p-6 sm:p-8 space-y-4">
          <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wider flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-accent-500" /> 2. Budget & Party Size
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="label">Number of Travelers</label>
              <input
                type="number"
                min="1"
                max="30"
                value={formData.travelers}
                onChange={(e) => updateField('travelers', parseInt(e.target.value) || 1)}
                className="input-field text-sm"
              />
            </div>
            <div>
              <label className="label">Total Budget Target</label>
              <input
                type="number"
                min="1000"
                step="1000"
                value={formData.budget}
                onChange={(e) => updateField('budget', parseInt(e.target.value) || 0)}
                className="input-field text-sm"
                required
              />
            </div>
            <div>
              <label className="label">Currency</label>
              <select
                value={formData.currency}
                onChange={(e) => updateField('currency', e.target.value)}
                className="input-field text-sm"
              >
                {currencyList.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div>
              <label className="label">Travel Style</label>
              <select
                value={formData.travelStyle}
                onChange={(e) => updateField('travelStyle', e.target.value)}
                className="input-field text-sm"
              >
                {travelStyles.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Preferred Transport</label>
              <select
                value={formData.transportPreference}
                onChange={(e) => updateField('transportPreference', e.target.value)}
                className="input-field text-sm"
              >
                {transportOptions.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Hotel Preference</label>
              <select
                value={formData.hotelPreference}
                onChange={(e) => updateField('hotelPreference', e.target.value)}
                className="input-field text-sm"
              >
                {hotelCategories.map(h => <option key={h} value={h}>{h}</option>)}
              </select>
            </div>
          </div>
        </div>

        {/* Interests selection */}
        <div className="card p-6 sm:p-8 space-y-4">
          <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wider flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-secondary-500" /> 3. Interests & Highlights
          </h2>
          <p className="text-xs text-gray-500">Select activities you want prioritized in your daily timeline:</p>
          <div className="flex flex-wrap gap-2 pt-1">
            {availableInterests.map((interest) => {
              const selected = formData.interests.includes(interest);
              return (
                <button
                  type="button"
                  key={interest}
                  onClick={() => toggleInterest(interest)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
                    selected
                      ? 'bg-primary-600 text-white border-primary-600 shadow-md shadow-primary-500/20'
                      : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {selected && <Check className="w-3 h-3 inline-block mr-1" />}
                  {interest}
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="submit"
          className="w-full btn-primary py-4 text-base font-bold shadow-xl shadow-primary-500/20 flex items-center justify-center gap-2"
        >
          <Sparkles className="w-5 h-5 text-yellow-300" />
          <span>Generate Intelligent AI Itinerary</span>
        </button>
      </form>
    </div>
  );
};

export default PlanTrip;
