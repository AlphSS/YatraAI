import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation, Link } from 'react-router-dom';
import {
  LayoutDashboard, Map, Briefcase, Compass, Hotel, Utensils,
  Plane, Train, Gem, Bot, AlertTriangle, Users, Heart,
  User, LogOut, Menu, X, Bell, Search, ChevronDown,
  Navigation, Shield
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import SOSButton from '../components/SOSButton';
import AIChat from '../components/AIChat';
import toast from 'react-hot-toast';

const navItems = [
  { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/plan-trip', icon: Map, label: 'Plan Trip' },
  { path: '/my-trips', icon: Briefcase, label: 'My Trips' },
  { path: '/explore', icon: Compass, label: 'Explore' },
  { path: '/hotels', icon: Hotel, label: 'Hotels' },
  { path: '/restaurants', icon: Utensils, label: 'Restaurants' },
  { path: '/flights', icon: Plane, label: 'Flights' },
  { path: '/trains', icon: Train, label: 'Trains' },
  { path: '/hidden-gems', icon: Gem, label: 'Hidden Gems' },
  { path: '/assistant', icon: Bot, label: 'AI Assistant' },
  { path: '/emergency', icon: AlertTriangle, label: 'Emergency Center', className: 'text-red-600 font-semibold' },
  { path: '/trusted-contacts', icon: Users, label: 'Trusted Contacts' },
  { path: '/wishlist', icon: Heart, label: 'Wishlist' },
  { path: '/profile', icon: User, label: 'Profile' },
];

const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden font-sans">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-white border-r border-gray-100 flex flex-col transform transition-transform duration-300 ease-in-out ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >
        {/* Brand */}
        <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
          <Link to="/dashboard" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-secondary-500 rounded-2xl flex items-center justify-center shadow-md shadow-primary-500/20">
              <Navigation className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="font-black text-gray-900 text-lg tracking-tight leading-none">Yatra AI</div>
              <div className="text-[11px] font-medium text-gray-400 mt-0.5">Intelligent Trip Planner</div>
            </div>
          </Link>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1.5 hover:bg-gray-100 rounded-lg text-gray-500"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation list */}
        <nav className="flex-1 px-3 py-4 overflow-y-auto space-y-1">
          {navItems.map(({ path, icon: Icon, label, className: customClass }) => (
            <Link
              key={path}
              to={path}
              onClick={() => setSidebarOpen(false)}
              className={`sidebar-link ${isActive(path) ? 'active' : ''} ${customClass || ''}`}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              <span className="text-sm">{label}</span>
            </Link>
          ))}
        </nav>

        {/* Sidebar SOS action */}
        <div className="p-3 border-t border-gray-100">
          <SOSButton />
        </div>

        {/* Logout bottom action */}
        <div className="px-3 pb-4">
          <button
            onClick={handleLogout}
            className="sidebar-link w-full text-red-500 hover:bg-red-50 hover:text-red-600"
          >
            <LogOut className="w-5 h-5" />
            <span className="text-sm">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Body */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="bg-white border-b border-gray-100 px-4 lg:px-8 py-3.5 flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-xl text-gray-600"
              aria-label="Toggle menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="hidden sm:flex items-center gap-2 bg-gray-100/80 px-3.5 py-2 rounded-xl text-xs text-gray-500 w-64 md:w-80 border border-gray-200/50">
              <Search className="w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search destinations, hotels, food..."
                className="bg-transparent focus:outline-none w-full text-gray-700"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link to="/plan-trip" className="hidden md:inline-flex items-center gap-1.5 btn-primary text-xs py-2 px-3.5">
              <Map className="w-3.5 h-3.5" /> Plan New Trip
            </Link>

            {/* Profile Menu dropdown */}
            <div className="relative">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2 hover:bg-gray-100 p-1.5 rounded-2xl transition-colors"
              >
                <div className="w-9 h-9 bg-gradient-to-br from-primary-600 to-secondary-500 rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-sm">
                  {user?.name ? user.name[0].toUpperCase() : 'U'}
                </div>
                <div className="hidden sm:block text-left pr-1">
                  <div className="text-xs font-bold text-gray-800 leading-tight">{user?.name || 'User'}</div>
                  <div className="text-[10px] text-gray-400">{user?.role || 'Traveler'}</div>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-gray-400 hidden sm:block" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 top-full mt-2 w-52 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50 animate-slide-up">
                  <div className="px-4 py-2 border-b border-gray-100">
                    <p className="text-xs font-bold text-gray-800 truncate">{user?.name}</p>
                    <p className="text-[11px] text-gray-400 truncate">{user?.email}</p>
                  </div>
                  <Link to="/profile" onClick={() => setProfileOpen(false)} className="flex items-center gap-2 px-4 py-2 text-xs text-gray-700 hover:bg-gray-50 font-medium">
                    <User className="w-3.5 h-3.5 text-gray-400" /> My Profile
                  </Link>
                  <Link to="/trusted-contacts" onClick={() => setProfileOpen(false)} className="flex items-center gap-2 px-4 py-2 text-xs text-gray-700 hover:bg-gray-50 font-medium">
                    <Shield className="w-3.5 h-3.5 text-gray-400" /> Trusted Contacts
                  </Link>
                  <hr className="my-1 border-gray-100" />
                  <button onClick={handleLogout} className="w-full flex items-center gap-2 px-4 py-2 text-xs text-red-600 hover:bg-red-50 font-medium">
                    <LogOut className="w-3.5 h-3.5" /> Log Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Scrollable Page Outlet */}
        <main className="flex-1 min-h-0 overflow-y-auto overscroll-contain scroll-smooth p-4 sm:p-6 lg:p-8 pb-28">
          <Outlet />
        </main>
      </div>

      {/* Global Floating AI Assistant */}
      <AIChat />
    </div>
  );
};

export default DashboardLayout;
