import React from 'react';
import { Link } from 'react-router-dom';
import { Navigation, ArrowLeft } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 text-center">
      <div className="max-w-md w-full bg-white rounded-3xl p-10 border border-gray-200 shadow-xl space-y-6">
        <div className="w-16 h-16 bg-primary-50 text-primary-600 rounded-3xl flex items-center justify-center mx-auto">
          <Navigation className="w-8 h-8" />
        </div>
        <div>
          <span className="text-6xl font-black text-slate-200 block">404</span>
          <h1 className="text-2xl font-black text-gray-900 mt-2">Page Off the Map</h1>
          <p className="text-xs text-gray-500 mt-2 leading-relaxed">
            The page or journey you are trying to reach does not exist or may have been relocated.
          </p>
        </div>
        <Link to="/dashboard" className="btn-primary py-3 px-6 text-xs font-bold inline-flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Return to Dashboard
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
