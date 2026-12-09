import React, { useState } from 'react';
import { AlertTriangle, Phone } from 'lucide-react';
import Modal from './Modal';
import { sendSOS } from '../services/emergencyService';
import useGeolocation from '../hooks/useGeolocation';
import toast from 'react-hot-toast';

const SOSButton = ({ destination = '' }) => {
  const [showModal, setShowModal] = useState(false);
  const [sending, setSending] = useState(false);
  const { location, getLocation } = useGeolocation();

  const handleSOSClick = () => {
    getLocation();
    setShowModal(true);
  };

  const handleConfirm = async () => {
    setSending(true);
    try {
      const result = await sendSOS({
        latitude: location?.lat || null,
        longitude: location?.lng || null,
        destination,
        message: `Emergency! I need immediate assistance.`,
      });
      toast.success(result.data.message || 'Emergency alert sent!');
      setShowModal(false);
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to send emergency alert. Please call emergency services directly.';
      toast.error(msg);
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <button
        onClick={handleSOSClick}
        className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 animate-pulse-slow"
        aria-label="SOS Emergency"
      >
        <AlertTriangle className="w-5 h-5" />
        SOS EMERGENCY
      </button>

      <Modal isOpen={showModal} onClose={() => !sending && setShowModal(false)} title="🚨 Emergency Alert">
        <div className="text-center space-y-4">
          <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto">
            <AlertTriangle className="w-10 h-10 text-red-600" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Send Emergency Alert?</h3>
            <p className="text-gray-600">
              This will send an emergency SMS to all your trusted contacts with your current location.
            </p>
          </div>
          {location && (
            <div className="bg-green-50 rounded-xl p-3 text-sm text-green-700">
              📍 Location detected: {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
            </div>
          )}
          {!location && (
            <div className="bg-yellow-50 rounded-xl p-3 text-sm text-yellow-700">
              ⚠️ Location not available. SMS will be sent without coordinates.
            </div>
          )}
          <div className="bg-red-50 rounded-xl p-3">
            <p className="text-red-700 text-sm font-medium">For life-threatening emergencies, always call 112 (India) or local emergency services directly.</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setShowModal(false)}
              disabled={sending}
              className="flex-1 btn-secondary"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirm}
              disabled={sending}
              className="flex-1 btn-danger flex items-center justify-center gap-2"
            >
              {sending ? 'Sending...' : '🚨 Send Alert'}
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default SOSButton;
