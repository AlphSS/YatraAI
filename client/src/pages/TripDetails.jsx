import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  MapPin, Calendar, Users, DollarSign, Clock, ArrowLeft,
  Download, ExternalLink, Hotel, Utensils, Gem, Shield,
  Package, Lightbulb, Sun, Sunset, Sunrise, Moon, Map as MapIcon,
  CheckCircle2, Share2, Sparkles, Navigation2
} from 'lucide-react';
import { getTrip } from '../services/tripService';
import MapView from '../components/MapView';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { getDestinationImage, getContextualPlaceImage } from '../utils/imageHelper';
import toast from 'react-hot-toast';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

const ActivityCard = ({ item, destination, timeSlot }) => {
  const fallback = getContextualPlaceImage(item.place, destination, 'attraction');
  const [photo, setPhoto] = useState(item.photo || fallback);

  return (
    <div className="flex flex-col sm:flex-row gap-4 p-4.5 rounded-3xl bg-white border border-slate-200/90 hover:border-primary-300 hover:shadow-lg transition-all group">
      {/* Activity Image */}
      <div className="sm:w-48 h-36 sm:h-auto rounded-2xl overflow-hidden bg-slate-900 flex-shrink-0 relative">
        <img
          src={photo}
          alt={item.place}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={() => {
            if (photo !== fallback) setPhoto(fallback);
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
        <span className="absolute bottom-2 left-2 bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-2 py-0.5 rounded-lg border border-white/10">
          📍 {timeSlot}
        </span>
      </div>

      {/* Activity Details */}
      <div className="flex-1 flex flex-col justify-between py-0.5">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h5 className="font-bold text-base text-slate-900 group-hover:text-primary-600 transition-colors">
              {item.place}
            </h5>
            {item.estimatedCost > 0 && (
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-xl flex-shrink-0 border border-emerald-100">
                ₹{item.estimatedCost?.toLocaleString()}
              </span>
            )}
          </div>
          <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
            {item.description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 mt-3 pt-2 border-t border-slate-100 text-xs text-slate-500">
          {item.duration && (
            <span className="flex items-center gap-1 font-medium">
              <Clock className="w-3.5 h-3.5 text-primary-500" /> {item.duration}
            </span>
          )}
          {item.transport && (
            <span className="text-primary-700 font-semibold bg-primary-50 px-2 py-0.5 rounded-lg">
              🚗 {item.transport}
            </span>
          )}
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.place + ' ' + (destination || ''))}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary-600 font-bold hover:underline inline-flex items-center gap-1 ml-auto"
          >
            <span>View on Maps</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};

const HotelCard = ({ hotel, dayNumber, destination }) => {
  const fallback = getContextualPlaceImage(hotel.name, destination, 'hotel');
  const [photo, setPhoto] = useState(hotel.photo || fallback);

  return (
    <div className="card overflow-hidden hover:shadow-xl transition-all group border-slate-200/90 flex flex-col justify-between">
      <div>
        <div className="relative h-48 w-full overflow-hidden bg-slate-900">
          <img
            src={photo}
            alt={hotel.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={() => {
              if (photo !== fallback) setPhoto(fallback);
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
          <span className="absolute top-3 left-3 bg-black/60 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1 rounded-full border border-white/20">
            Day {dayNumber} Stay
          </span>
          {hotel.estimatedCostPerNight && (
            <span className="absolute bottom-3 left-3 bg-emerald-500/90 backdrop-blur-md text-white text-xs font-black px-3 py-1 rounded-xl shadow">
              ₹{hotel.estimatedCostPerNight?.toLocaleString()} / night
            </span>
          )}
        </div>

        <div className="p-5 space-y-2.5">
          <h4 className="font-bold text-lg text-slate-900 group-hover:text-primary-600 transition-colors">
            {hotel.name}
          </h4>
          <p className="text-xs text-slate-500 flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-primary-500" />
            <span>{hotel.area || destination}</span>
          </p>

          {hotel.amenities?.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-2">
              {hotel.amenities.map((a, i) => (
                <span key={i} className="text-[11px] bg-slate-100 text-slate-700 px-2.5 py-1 rounded-lg font-medium">
                  {a}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="p-5 pt-0">
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(hotel.name + ' ' + destination)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full btn-primary text-xs sm:text-sm py-2.5 font-bold flex items-center justify-center gap-1.5 shadow-sm"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span>View on Maps / Book</span>
        </a>
      </div>
    </div>
  );
};

const DiningCard = ({ restaurant, dayNumber, destination }) => {
  const fallback = getContextualPlaceImage(restaurant.name, destination, 'restaurant');
  const [photo, setPhoto] = useState(restaurant.photo || fallback);

  return (
    <div className="card overflow-hidden hover:shadow-xl transition-all group border-slate-200/90 flex flex-col justify-between">
      <div>
        <div className="relative h-44 w-full overflow-hidden bg-slate-900">
          <img
            src={photo}
            alt={restaurant.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={() => {
              if (photo !== fallback) setPhoto(fallback);
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
          <span className="absolute top-3 left-3 bg-amber-500/90 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1 rounded-full border border-white/20">
            Day {dayNumber} Dining
          </span>
          {restaurant.cuisine && (
            <span className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md text-amber-300 text-xs font-bold px-2.5 py-1 rounded-xl border border-white/10">
              {restaurant.cuisine}
            </span>
          )}
        </div>

        <div className="p-5 space-y-2.5">
          <h4 className="font-bold text-base sm:text-lg text-slate-900 group-hover:text-amber-600 transition-colors">
            {restaurant.name}
          </h4>
          {restaurant.recommendedDish && (
            <div className="text-xs font-semibold text-amber-900 bg-amber-50/80 border border-amber-200/70 p-2.5 rounded-xl">
              🍽️ <span className="font-bold">Must-Try:</span> {restaurant.recommendedDish}
            </div>
          )}
        </div>
      </div>

      <div className="p-5 pt-0">
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(restaurant.name + ' ' + destination)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full btn-secondary text-xs sm:text-sm py-2.5 font-bold flex items-center justify-center gap-1.5 hover:border-amber-400 hover:text-amber-700"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span>Directions on Maps</span>
        </a>
      </div>
    </div>
  );
};

const GemCard = ({ gem, destination }) => {
  const fallback = getContextualPlaceImage(gem.name, destination, 'attraction');
  const [photo, setPhoto] = useState(gem.photo || fallback);

  return (
    <div className="card overflow-hidden hover:shadow-xl transition-all group border-slate-200/90 flex flex-col justify-between">
      <div>
        <div className="relative h-44 w-full overflow-hidden bg-slate-900">
          <img
            src={photo}
            alt={gem.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={() => {
              if (photo !== fallback) setPhoto(fallback);
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
          <span className="absolute top-3 left-3 bg-pink-600/90 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1 rounded-full border border-white/20 flex items-center gap-1">
            <Gem className="w-3 h-3 text-pink-200" /> Hidden Gem
          </span>
        </div>

        <div className="p-5 space-y-2.5">
          <h4 className="font-bold text-base sm:text-lg text-slate-900 group-hover:text-pink-600 transition-colors">
            {gem.name}
          </h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            {gem.description}
          </p>
          {gem.whyVisit && (
            <p className="text-xs italic text-primary-700 bg-primary-50/60 p-2 rounded-xl font-medium">
              ✨ Why visit: {gem.whyVisit}
            </p>
          )}
        </div>
      </div>

      <div className="p-5 pt-0">
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(gem.name + ' ' + destination)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full btn-secondary text-xs sm:text-sm py-2.5 font-bold flex items-center justify-center gap-1.5 hover:text-pink-600 hover:border-pink-300"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span>Explore Location</span>
        </a>
      </div>
    </div>
  );
};

const TripDetails = () => {
  const { id } = useParams();
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('itinerary');

  useEffect(() => {
    const fetchTrip = async () => {
      try {
        const res = await getTrip(id);
        setTrip(res.data.trip);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load trip details');
      } finally {
        setLoading(false);
      }
    };
    fetchTrip();
  }, [id]);

  const exportPDF = () => {
    if (!trip) return;
    const doc = new jsPDF();
    let y = 20;

    doc.setFontSize(22);
    doc.setTextColor(37, 99, 235);
    doc.text('YATRA AI — Travel Itinerary', 14, y);
    y += 10;

    doc.setFontSize(14);
    doc.setTextColor(30, 41, 59);
    doc.text(trip.itinerary?.tripTitle || `${trip.source} to ${trip.destination}`, 14, y);
    y += 8;

    doc.setFontSize(10);
    doc.setTextColor(100, 116, 139);
    doc.text(`Dates: ${new Date(trip.startDate).toLocaleDateString()} - ${new Date(trip.endDate).toLocaleDateString()} | Travelers: ${trip.travelers} | Budget: ${trip.currency} ${trip.budget?.toLocaleString()}`, 14, y);
    y += 12;

    const rows = [];
    (trip.itinerary?.days || []).forEach(day => {
      const acts = [...(day.morning || []), ...(day.afternoon || []), ...(day.evening || [])];
      acts.forEach(a => {
        rows.push([`Day ${day.day}`, a.place || '-', a.description || '-', `₹${a.estimatedCost || 0}`]);
      });
    });

    if (rows.length > 0) {
      doc.autoTable({
        startY: y,
        head: [['Day', 'Activity / Spot', 'Description', 'Est. Cost']],
        body: rows,
        headStyles: { fillColor: [37, 99, 235] },
        styles: { fontSize: 8 },
      });
    }

    doc.save(`YatraAI_${trip.destination.replace(/\s+/g, '_')}_Itinerary.pdf`);
    toast.success('Itinerary PDF downloaded.');
  };

  if (loading) return <div className="flex justify-center py-20"><LoadingSpinner size="lg" /></div>;
  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />;
  if (!trip) return null;

  const it = trip.itinerary || {};
  const days = it.days || [];
  const heroImage = getDestinationImage(trip.destination);

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in pb-16">
      {/* Top Breadcrumb */}
      <Link to="/my-trips" className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-primary-600">
        <ArrowLeft className="w-3.5 h-3.5" /> Back to My Trips
      </Link>

      {/* Hero Card with Destination Photography */}
      <div
        className="card p-6 sm:p-10 text-white relative overflow-hidden shadow-2xl bg-cover bg-center border-none"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(15, 23, 42, 0.90) 0%, rgba(30, 58, 138, 0.80) 50%, rgba(15, 23, 42, 0.70) 100%), url(${heroImage})`
        }}
      >
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest text-teal-300 mb-2 border border-white/20">
              <Sparkles className="w-3 h-3 text-amber-300" />
              {trip.travelStyle} • {trip.numberOfDays} Days Complete Plan
            </span>
            <h1 className="text-2xl sm:text-4xl font-black mt-2 mb-2 tracking-tight">
              {it.tripTitle || `${trip.source} → ${trip.destination}`}
            </h1>
            <p className="text-xs sm:text-base text-slate-200 max-w-3xl leading-relaxed font-normal">
              {it.summary || 'AI-tailored complete daily travel blueprint with original stays, dining, and landmarks.'}
            </p>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              onClick={exportPDF}
              className="btn-primary bg-white text-primary-800 hover:bg-slate-100 py-3 px-5 text-xs sm:text-sm font-bold flex items-center gap-2 shadow-lg"
            >
              <Download className="w-4 h-4" /> Download PDF
            </button>
          </div>
        </div>

        {/* Metadata Badges */}
        <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-6 border-t border-white/20 text-xs sm:text-sm">
          <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/10">
            <span className="text-slate-300 block text-[10px] font-bold uppercase">Route</span>
            <span className="font-extrabold text-white text-sm sm:text-base">{trip.source} → {trip.destination}</span>
          </div>
          <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/10">
            <span className="text-slate-300 block text-[10px] font-bold uppercase">Dates</span>
            <span className="font-extrabold text-white text-sm sm:text-base">
              {new Date(trip.startDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })} - {new Date(trip.endDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
            </span>
          </div>
          <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/10">
            <span className="text-slate-300 block text-[10px] font-bold uppercase">Travelers</span>
            <span className="font-extrabold text-white text-sm sm:text-base">{trip.travelers} Guest(s)</span>
          </div>
          <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/10">
            <span className="text-slate-300 block text-[10px] font-bold uppercase">Estimated Budget</span>
            <span className="font-extrabold text-teal-300 text-sm sm:text-base">{trip.currency} {(it.totalEstimatedCost || trip.budget)?.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex gap-2 border-b border-gray-200 overflow-x-auto pb-1 text-xs sm:text-sm font-bold scrollbar-none">
        {[
          { key: 'itinerary', label: 'Day-Wise Itinerary' },
          { key: 'hotels', label: 'Recommended Stays' },
          { key: 'dining', label: 'Food & Dining' },
          { key: 'gems', label: 'Hidden Gems' },
          { key: 'safety', label: 'Safety & Packing' },
          { key: 'map', label: 'Interactive Map' },
        ].map(t => (
          <button
            key={t.key}
            onClick={() => setActiveTab(t.key)}
            className={`px-5 py-3 rounded-2xl transition-all whitespace-nowrap text-sm ${
              activeTab === t.key
                ? 'bg-primary-600 text-white shadow-md'
                : 'text-gray-600 hover:bg-slate-100 hover:text-gray-900'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab 1: Day-Wise Itinerary */}
      {activeTab === 'itinerary' && (
        <div className="space-y-8">
          {days.map((day) => (
            <div key={day.day} className="card p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 bg-primary-600 text-white rounded-2xl flex items-center justify-center text-sm font-black shadow-md shadow-primary-500/20">
                    Day {day.day}
                  </span>
                  <div>
                    <h3 className="font-black text-lg sm:text-xl text-gray-900">{day.title || `Day ${day.day}`}</h3>
                    {day.date && <p className="text-xs text-gray-400 mt-0.5">{day.date}</p>}
                  </div>
                </div>
                {day.estimatedCost > 0 && (
                  <span className="badge bg-emerald-50 text-emerald-700 font-extrabold text-xs sm:text-sm py-1.5 px-3 border border-emerald-100">
                    Est. ₹{day.estimatedCost?.toLocaleString()}
                  </span>
                )}
              </div>

              {/* Day Time Segments */}
              <div className="space-y-4">
                {day.morning?.length > 0 && (
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-bold text-amber-600 uppercase tracking-wider mb-2.5">
                      <Sunrise className="w-4 h-4" /> Morning Exploration
                    </div>
                    <div className="space-y-3">
                      {day.morning.map((act, i) => (
                        <ActivityCard key={i} item={act} destination={trip.destination} timeSlot="Morning" />
                      ))}
                    </div>
                  </div>
                )}

                {day.afternoon?.length > 0 && (
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-bold text-orange-600 uppercase tracking-wider mb-2.5 mt-4">
                      <Sun className="w-4 h-4" /> Afternoon Highlights
                    </div>
                    <div className="space-y-3">
                      {day.afternoon.map((act, i) => (
                        <ActivityCard key={i} item={act} destination={trip.destination} timeSlot="Afternoon" />
                      ))}
                    </div>
                  </div>
                )}

                {day.evening?.length > 0 && (
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-bold text-purple-600 uppercase tracking-wider mb-2.5 mt-4">
                      <Sunset className="w-4 h-4" /> Evening & Sunset
                    </div>
                    <div className="space-y-3">
                      {day.evening.map((act, i) => (
                        <ActivityCard key={i} item={act} destination={trip.destination} timeSlot="Evening" />
                      ))}
                    </div>
                  </div>
                )}

                {day.night?.length > 0 && (
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-600 uppercase tracking-wider mb-2.5 mt-4">
                      <Moon className="w-4 h-4" /> Night Experiences
                    </div>
                    <div className="space-y-3">
                      {day.night.map((act, i) => (
                        <ActivityCard key={i} item={act} destination={trip.destination} timeSlot="Night" />
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Day Travel Tips */}
              {day.travelTips?.length > 0 && (
                <div className="bg-amber-50/80 border border-amber-200/70 rounded-2xl p-4 text-xs text-amber-900 mt-4">
                  <span className="font-bold flex items-center gap-1.5 mb-1.5 text-sm text-amber-950">
                    <Lightbulb className="w-4 h-4 text-amber-600" /> Pro Tips for Day {day.day}:
                  </span>
                  <ul className="list-disc list-inside space-y-1 text-xs text-amber-800">
                    {day.travelTips.map((tip, idx) => <li key={idx}>{tip}</li>)}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Tab 2: Hotels with Real Photos */}
      {activeTab === 'hotels' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {days.map((day, idx) => day.hotel && (
            <HotelCard key={idx} hotel={day.hotel} dayNumber={day.day} destination={trip.destination} />
          ))}
        </div>
      )}

      {/* Tab 3: Dining with Real Photos */}
      {activeTab === 'dining' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {days.flatMap(d => (d.restaurants || []).map(r => ({ ...r, day: d.day }))).map((rest, idx) => (
            <DiningCard key={idx} restaurant={rest} dayNumber={rest.day} destination={trip.destination} />
          ))}
        </div>
      )}

      {/* Tab 4: Hidden Gems with Real Photos */}
      {activeTab === 'gems' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {(it.hiddenGems || []).map((gem, idx) => (
            <GemCard key={idx} gem={gem} destination={trip.destination} />
          ))}
        </div>
      )}

      {/* Tab 5: Safety & Packing */}
      {activeTab === 'safety' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="card p-6 sm:p-8 space-y-4">
            <h3 className="font-bold text-base text-gray-900 flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary-600" /> Safety Protocols
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm text-gray-600">
              {(it.safetyTips || ['Keep emergency numbers (112) handy.', 'Follow local authority guidelines.']).map((tip, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-teal-500 flex-shrink-0 mt-0.5" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card p-6 sm:p-8 space-y-4">
            <h3 className="font-bold text-base text-gray-900 flex items-center gap-2">
              <Package className="w-5 h-5 text-secondary-600" /> Recommended Packing
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm text-gray-600">
              {(it.packingList || ['Sunscreen and hydration gear', 'Comfortable footwear', 'Universal adapters']).map((item, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-primary-500 flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Tab 6: Map */}
      {activeTab === 'map' && (
        <div className="card p-4 space-y-3">
          <MapView
            center={[20.5937, 78.9629]}
            zoom={6}
            height="500px"
            markers={[
              { lat: 28.6139, lng: 77.2090, type: 'source', popup: { title: trip.source } },
              { lat: 15.2993, lng: 74.1240, type: 'destination', popup: { title: trip.destination } },
            ]}
          />
        </div>
      )}
    </div>
  );
};

export default TripDetails;
