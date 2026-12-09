import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Shield, Phone, Hospital, ShieldCheck } from 'lucide-react';
import SOSButton from '../components/SOSButton';

const emergencyHotlines = [
  { name: 'National Emergency Helpline', number: '112', desc: 'Unified Police, Fire & Ambulance', icon: '🚨' },
  { name: 'Police Helpline', number: '100', desc: 'Law Enforcement Assistance', icon: '👮' },
  { name: 'Ambulance / Medical Emergency', number: '108', desc: 'Immediate Medical First Response', icon: '🚑' },
  { name: 'Women Helpline', number: '1091', desc: '24x7 Safety & Assistance', icon: '🛡️' },
  { name: 'Tourist Helpline (India)', number: '1363', desc: 'Incredible India Toll-Free Helpline', icon: '🗺️' },
  { name: 'Disaster Management Services', number: '1078', desc: 'National Disaster Helpline', icon: '⚠️' },
];

const Emergency = () => {
  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">Yatra Emergency Shield</h1>
        <p className="text-xs sm:text-sm text-gray-500">24/7 Traveler Protection Hub, Emergency SMS SOS & Nearby Emergency Centers</p>
      </div>

      {/* SOS Banner */}
      <div className="card p-8 bg-gradient-to-r from-red-600 via-red-700 to-rose-700 text-white shadow-xl shadow-red-900/10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center sm:text-left">
            <div className="inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-xs font-bold">
              <AlertTriangle className="w-4 h-4 text-yellow-300" />
              <span>Instant GPS SOS Broadcast</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black">Trigger Emergency SOS Alert</h2>
            <p className="text-xs sm:text-sm text-red-100 max-w-xl">
              Transmits your live latitude/longitude Google Maps location and emergency message to your designated trusted contacts immediately.
            </p>
          </div>

          <div className="flex-shrink-0">
            <SOSButton />
          </div>
        </div>
      </div>

      {/* Quick Navigation Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Link to="/emergency/hospitals" className="card p-6 hover:shadow-lg transition-shadow border-l-4 border-l-red-500">
          <div className="w-12 h-12 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center mb-3">
            <Hospital className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-base text-gray-900">Nearby Hospitals</h3>
          <p className="text-xs text-gray-500 mt-1">Locate verified medical centers and clinics near your coordinates.</p>
        </Link>

        <Link to="/emergency/police" className="card p-6 hover:shadow-lg transition-shadow border-l-4 border-l-blue-600">
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-3">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-base text-gray-900">Police Stations</h3>
          <p className="text-xs text-gray-500 mt-1">Find law enforcement posts and direct contact hotlines.</p>
        </Link>

        <Link to="/trusted-contacts" className="card p-6 hover:shadow-lg transition-shadow border-l-4 border-l-teal-600">
          <div className="w-12 h-12 bg-teal-50 text-teal-600 rounded-2xl flex items-center justify-center mb-3">
            <Shield className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-base text-gray-900">Trusted Contacts</h3>
          <p className="text-xs text-gray-500 mt-1">Configure family & friends to notify during emergency situations.</p>
        </Link>
      </div>

      {/* National Emergency Directory */}
      <div className="card p-6 sm:p-8 space-y-4">
        <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
          <Phone className="w-5 h-5 text-primary-600" /> Official Emergency Hotlines
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {emergencyHotlines.map((h, i) => (
            <a
              key={i}
              href={`tel:${h.number}`}
              className="p-4 bg-gray-50 rounded-2xl border border-gray-100 hover:bg-white hover:border-primary-200 transition-all flex items-start gap-3 group"
            >
              <span className="text-2xl">{h.icon}</span>
              <div>
                <span className="text-base font-black text-primary-700 block group-hover:underline">
                  {h.number}
                </span>
                <h4 className="text-xs font-bold text-gray-900 mt-0.5">{h.name}</h4>
                <p className="text-[11px] text-gray-400 mt-0.5">{h.desc}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Emergency;
