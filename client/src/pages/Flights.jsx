import React, { useState } from 'react';
import { Plane, Search, ExternalLink } from 'lucide-react';
import api from '../services/api';
import toast from 'react-hot-toast';

const cabinClasses = ['Economy', 'Premium Economy', 'Business', 'First Class'];

const Flights = () => {
  const [form, setForm] = useState({
    from: 'DEL',
    to: 'GOI',
    departure: new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0],
    returnDate: '',
    passengers: 2,
    cabin: 'Economy',
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!form.from || !form.to || !form.departure) {
      toast.error('Please enter origin, destination, and departure date');
      return;
    }
    setLoading(true);
    try {
      const res = await api.get('/api/flights/search', { params: form });
      setResult(res.data);
    } catch (err) {
      toast.error('Failed to search flight routes.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">Flight Search & Comparison</h1>
        <p className="text-xs sm:text-sm text-gray-500">Discover and compare direct routes across partner airlines</p>
      </div>

      <form onSubmit={handleSearch} className="card p-6 sm:p-8 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="label">Origin Airport / City *</label>
            <input
              type="text"
              placeholder="e.g. DEL (Delhi)"
              value={form.from}
              onChange={(e) => setForm({ ...form, from: e.target.value })}
              className="input-field text-sm"
              required
            />
          </div>
          <div>
            <label className="label">Destination Airport / City *</label>
            <input
              type="text"
              placeholder="e.g. GOI (Goa)"
              value={form.to}
              onChange={(e) => setForm({ ...form, to: e.target.value })}
              className="input-field text-sm"
              required
            />
          </div>
          <div>
            <label className="label">Departure Date *</label>
            <input
              type="date"
              value={form.departure}
              onChange={(e) => setForm({ ...form, departure: e.target.value })}
              className="input-field text-sm"
              required
            />
          </div>
          <div>
            <label className="label">Return Date (Optional)</label>
            <input
              type="date"
              value={form.returnDate}
              onChange={(e) => setForm({ ...form, returnDate: e.target.value })}
              className="input-field text-sm"
            />
          </div>
          <div>
            <label className="label">Passengers</label>
            <input
              type="number"
              min="1"
              max="9"
              value={form.passengers}
              onChange={(e) => setForm({ ...form, passengers: parseInt(e.target.value) || 1 })}
              className="input-field text-sm"
            />
          </div>
          <div>
            <label className="label">Cabin Class</label>
            <select
              value={form.cabin}
              onChange={(e) => setForm({ ...form, cabin: e.target.value })}
              className="input-field text-sm"
            >
              {cabinClasses.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>

        <button type="submit" disabled={loading} className="w-full btn-primary py-3.5 text-sm font-bold flex items-center justify-center gap-2">
          <Plane className="w-4 h-4" />
          <span>{loading ? 'Searching...' : 'Search Flight Options'}</span>
        </button>
      </form>

      {result && (
        <div className="card p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2">
            <Plane className="w-5 h-5 text-primary-600" />
            <h3 className="font-bold text-base text-gray-900">
              Verified Routes: {form.from} → {form.to} ({form.departure})
            </h3>
          </div>

          <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-2xl text-xs text-amber-900">
            {result.note}
          </div>

          <div className="space-y-3 pt-2">
            {result.providers?.map((p, idx) => (
              <a
                key={idx}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 bg-gray-50 border border-gray-200 rounded-2xl hover:border-primary-300 hover:bg-white transition-all group"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{p.icon}</span>
                  <div>
                    <h4 className="font-bold text-sm text-gray-900 group-hover:text-primary-600 transition-colors">{p.name}</h4>
                    <span className="text-[11px] text-gray-400">{p.type}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-xs font-bold text-primary-600">
                  <span>Explore on {p.name}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </div>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Flights;
