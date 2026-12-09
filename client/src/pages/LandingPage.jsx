import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Navigation, Map, Hotel, Utensils, Plane, Train, Gem, Bot,
  AlertTriangle, Star, ArrowRight, CheckCircle, Globe, Shield,
  Sparkles, Users, MapPin, Clock, ShieldCheck, Award, HeartHandshake
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const features = [
  { icon: Bot, title: 'AI Trip Itinerary', description: 'Personalized day-wise travel plans generated with Google Gemini AI based on your exact budget and style.', color: 'bg-blue-50 text-blue-600' },
  { icon: Map, title: 'Smart Route Maps', description: 'Interactive visual maps with optimized daily routes, distance estimates, and navigation links.', color: 'bg-teal-50 text-teal-600' },
  { icon: Hotel, title: 'Stays & Hotels', description: 'Verified accommodation discovery with price levels, amenities, and external booking readiness.', color: 'bg-purple-50 text-purple-600' },
  { icon: Utensils, title: 'Food & Dining', description: 'Discover local restaurants, culinary hotspots, and regional delicacies near your daily stops.', color: 'bg-orange-50 text-orange-600' },
  { icon: Plane, title: 'Flight Discovery', description: 'Seamless flight route comparison and meta-search links across global airlines.', color: 'bg-sky-50 text-sky-600' },
  { icon: Train, title: 'Railway Routes', description: 'Train schedules and direct booking connectivity to official railway systems.', color: 'bg-emerald-50 text-emerald-600' },
  { icon: Gem, title: 'Hidden Gems', description: 'AI-curated offbeat spots, local heritage, and secret viewpoints missed by typical guidebooks.', color: 'bg-pink-50 text-pink-600' },
  { icon: AlertTriangle, title: 'Emergency SOS Shield', description: 'One-touch SOS with automatic GPS SMS notifications to your emergency circle.', color: 'bg-red-50 text-red-600' },
];

const steps = [
  { step: '01', title: 'Share Your Journey', description: 'Enter source, destination, dates, group size, budget, and travel preferences.', icon: MapPin },
  { step: '02', title: 'AI Optimizes Plan', description: 'Gemini AI constructs an intelligent day-wise schedule grouped by geographical proximity.', icon: Sparkles },
  { step: '03', title: 'Explore & Customize', description: 'Discover hotels, authentic food, hidden gems, and export clean PDF itineraries.', icon: Globe },
  { step: '04', title: 'Stay Protected', description: 'Travel with confidence backed by our 24/7 emergency shield and offline access.', icon: ShieldCheck },
];

const testimonials = [
  { name: 'Aditya Roy', location: 'Bengaluru, India', text: 'Yatra AI created a flawless 5-day Kerala backwaters plan in 20 seconds. Every restaurant recommendation was spot on!', rating: 5 },
  { name: 'Dr. Sarah Jenkins', location: 'London, UK', text: 'The safety features and emergency SOS link with live GPS gave me tremendous confidence while backpacking Rajasthan alone.', rating: 5 },
  { name: 'Ananya Verma', location: 'Mumbai, India', text: 'The hidden gems feature found us an ancient ruined fort in Goa that zero blogs mentioned. Pure magic.', rating: 5 },
];

const LandingPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) navigate('/dashboard');
  }, [user, navigate]);

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 bg-gradient-to-br from-primary-600 to-secondary-500 rounded-2xl flex items-center justify-center shadow-lg shadow-primary-500/25">
                <Navigation className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="font-black text-2xl tracking-tight text-gray-900">Yatra AI</span>
                <span className="hidden sm:inline-block text-[11px] font-bold bg-primary-50 text-primary-700 px-2 py-0.5 rounded-full ml-2">v2.0</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Link to="/login" className="text-sm font-bold text-gray-700 hover:text-primary-600 px-4 py-2 transition-colors">
                Sign In
              </Link>
              <Link to="/register" className="btn-primary text-sm py-2.5 px-6 shadow-md shadow-primary-500/20">
                Get Started Free
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary-900 via-primary-800 to-slate-900 text-white py-24 lg:py-36">
        <div className="absolute inset-0 bg-hero-pattern opacity-10" />
        <div className="absolute top-10 left-1/4 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-secondary-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md rounded-full px-4 py-1.5 text-xs font-semibold text-primary-200 mb-8 border border-white/10 shadow-inner">
            <Sparkles className="w-4 h-4 text-yellow-400" />
            <span>Plan Smarter. Travel Better. Stay Safer.</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.1] mb-8 max-w-5xl mx-auto">
            Your Journey. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-teal-300 to-cyan-400">
              Intelligently Planned by AI.
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 mb-12 max-w-3xl mx-auto font-normal leading-relaxed">
            Discover breathtaking destinations, generate optimized day-wise itineraries, book curated stays, and travel securely with our integrated emergency response shield.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
            <Link to="/register" className="w-full sm:w-auto btn-primary py-4 px-8 text-base shadow-xl shadow-primary-600/30 flex items-center justify-center gap-2">
              <span>Plan My Trip With AI</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/login" className="w-full sm:w-auto btn-secondary py-4 px-8 text-base bg-white/10 hover:bg-white/20 text-white border-white/20 backdrop-blur-md">
              Explore Demo Trips
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mt-20 pt-12 border-t border-white/10">
            {[
              { val: '50,000+', lbl: 'Itineraries Created' },
              { val: '180+', lbl: 'Cities Supported' },
              { val: '100% Free', lbl: 'Core AI Planning' },
              { val: '24/7 SOS', lbl: 'Emergency Shield' },
            ].map((s, idx) => (
              <div key={idx} className="text-center">
                <div className="text-3xl font-black text-white">{s.val}</div>
                <div className="text-xs text-slate-400 mt-1 font-medium">{s.lbl}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-slate-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-black uppercase tracking-widest text-primary-600 mb-2">Effortless Planning</h2>
            <h3 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">How Yatra AI Works</h3>
            <p className="text-gray-500 mt-3 text-base">Four simple steps to transform travel planning from hours to seconds.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((s, idx) => (
              <div key={idx} className="bg-white rounded-3xl p-8 border border-gray-200/70 shadow-sm relative group hover:shadow-xl transition-all duration-300">
                <div className="text-4xl font-black text-slate-100 absolute top-6 right-6 select-none">{s.step}</div>
                <div className="w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center text-primary-600 mb-6 group-hover:scale-110 transition-transform">
                  <s.icon className="w-7 h-7" />
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">{s.title}</h4>
                <p className="text-sm text-gray-500 leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-black uppercase tracking-widest text-secondary-600 mb-2">Comprehensive Features</h2>
            <h3 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">Everything You Need for Perfect Travels</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, idx) => (
              <div key={idx} className="card p-7 hover:shadow-lg transition-all duration-200 border-gray-200/80">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-5 ${f.color}`}>
                  <f.icon className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-gray-900 text-base mb-2">{f.title}</h4>
                <p className="text-xs text-gray-500 leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-slate-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h3 className="text-3xl font-black text-gray-900 tracking-tight">Loved by Travelers Worldwide</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <div key={idx} className="bg-white rounded-3xl p-8 border border-gray-200/70 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex gap-1 text-yellow-400 mb-4">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-700 text-sm leading-relaxed italic mb-6">"{t.text}"</p>
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary-600 to-secondary-500 flex items-center justify-center text-white font-bold text-sm">
                    {t.name[0]}
                  </div>
                  <div>
                    <h5 className="font-bold text-sm text-gray-900">{t.name}</h5>
                    <p className="text-xs text-gray-400">{t.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-20 bg-gradient-to-r from-primary-700 via-primary-600 to-secondary-600 text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl font-black tracking-tight mb-4">Ready for Your Next Unforgettable Journey?</h2>
          <p className="text-primary-100 text-base mb-8 max-w-xl mx-auto">
            Experience AI trip planning, live itinerary navigation, verified stays, and complete emergency protection in one free app.
          </p>
          <Link to="/register" className="btn-secondary py-4 px-10 text-base font-bold bg-white text-primary-700 hover:bg-gray-100 shadow-2xl inline-flex items-center gap-2">
            <span>Start Planning For Free</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 text-sm border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-primary-600 rounded-xl flex items-center justify-center text-white">
              <Navigation className="w-5 h-5" />
            </div>
            <div>
              <span className="font-bold text-white text-base">Yatra AI</span>
              <p className="text-xs text-slate-400">Plan Smarter. Travel Better. Stay Safer.</p>
            </div>
          </div>
          <p className="text-xs">© {new Date().getFullYear()} Yatra AI — Production-Grade MERN Intelligent Travel Platform.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
