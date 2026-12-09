import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { TripProvider } from './context/TripContext';
import ProtectedRoute from './components/ProtectedRoute';
import DashboardLayout from './layouts/DashboardLayout';

// Pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import Dashboard from './pages/Dashboard';
import PlanTrip from './pages/PlanTrip';
import TripDetails from './pages/TripDetails';
import MyTrips from './pages/MyTrips';
import Explore from './pages/Explore';
import Hotels from './pages/Hotels';
import HotelDetails from './pages/HotelDetails';
import Restaurants from './pages/Restaurants';
import Flights from './pages/Flights';
import Trains from './pages/Trains';
import HiddenGems from './pages/HiddenGems';
import Assistant from './pages/Assistant';
import Emergency from './pages/Emergency';
import Hospitals from './pages/Hospitals';
import PoliceStations from './pages/PoliceStations';
import TrustedContacts from './pages/TrustedContacts';
import Wishlist from './pages/Wishlist';
import Profile from './pages/Profile';
import NotFound from './pages/NotFound';

function App() {
  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <AuthProvider>
        <TripProvider>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3500,
              style: {
                background: '#0F172A',
                color: '#F8FAFC',
                borderRadius: '16px',
                fontSize: '13px',
                fontWeight: '600',
              },
            }}
          />
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />

            {/* Protected Routes inside DashboardLayout */}
            <Route element={<ProtectedRoute />}>
              <Route element={<DashboardLayout />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/plan-trip" element={<PlanTrip />} />
                <Route path="/trip/:id" element={<TripDetails />} />
                <Route path="/my-trips" element={<MyTrips />} />
                <Route path="/explore" element={<Explore />} />
                <Route path="/hotels" element={<Hotels />} />
                <Route path="/hotels/:id" element={<HotelDetails />} />
                <Route path="/restaurants" element={<Restaurants />} />
                <Route path="/flights" element={<Flights />} />
                <Route path="/trains" element={<Trains />} />
                <Route path="/hidden-gems" element={<HiddenGems />} />
                <Route path="/assistant" element={<Assistant />} />
                <Route path="/emergency" element={<Emergency />} />
                <Route path="/emergency/hospitals" element={<Hospitals />} />
                <Route path="/emergency/police" element={<PoliceStations />} />
                <Route path="/trusted-contacts" element={<TrustedContacts />} />
                <Route path="/wishlist" element={<Wishlist />} />
                <Route path="/profile" element={<Profile />} />
              </Route>
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </TripProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
