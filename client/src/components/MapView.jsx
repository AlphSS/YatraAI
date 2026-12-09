
import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix Leaflet default marker icons for bundlers
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const createCustomIcon = (color, emoji) => L.divIcon({
  html: `<div style="background:${color};width:32px;height:32px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);border:2px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3);display:flex;align-items:center;justify-content:center;">
    <span style="transform:rotate(45deg);font-size:14px;">${emoji}</span>
  </div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32],
  className: 'custom-map-pin',
});

const markerConfigs = {
  hotel: { color: '#2563eb', emoji: '🏨' },
  restaurant: { color: '#f59e0b', emoji: '🍽️' },
  attraction: { color: '#14b8a6', emoji: '🏛️' },
  hospital: { color: '#dc2626', emoji: '🏥' },
  police: { color: '#1d4ed8', emoji: '👮' },
  pharmacy: { color: '#16a34a', emoji: '💊' },
  source: { color: '#059669', emoji: '📍' },
  destination: { color: '#7c3aed', emoji: '🎯' },
  default: { color: '#6b7280', emoji: '📌' },
};

const MapView = ({ center, zoom = 12, markers = [], polyline = null, height = '400px', className = '' }) => {
  const mapCenter = center || [20.5937, 78.9629];

  return (
    <div style={{ height }} className={`rounded-2xl overflow-hidden border border-gray-200 z-0 relative ${className}`}>
      <MapContainer
        center={mapCenter}
        zoom={zoom}
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {markers.map((marker, index) => {
          if (!marker || marker.lat === undefined || marker.lng === undefined) return null;
          const config = markerConfigs[marker.type] || markerConfigs.default;
          const icon = createCustomIcon(config.color, config.emoji);
          return (
            <Marker key={index} position={[marker.lat, marker.lng]} icon={icon}>
              {marker.popup && (
                <Popup>
                  <div className="p-1 min-w-[150px]">
                    <strong className="block text-sm font-bold text-gray-800">{marker.popup.title}</strong>
                    {marker.popup.description && <p className="text-xs mt-1 text-gray-600">{marker.popup.description}</p>}
                    {marker.popup.rating && <p className="text-xs text-yellow-600 font-semibold mt-1">⭐ {marker.popup.rating}</p>}
                    {marker.popup.link && (
                      <a href={marker.popup.link} target="_blank" rel="noopener noreferrer" className="block text-xs text-blue-600 font-medium underline mt-2">
                        Open in Google Maps
                      </a>
                    )}
                  </div>
                </Popup>
              )}
            </Marker>
          );
        })}
        {polyline && polyline.length > 0 && (
          <Polyline positions={polyline} color="#2563eb" weight={4} opacity={0.8} />
        )}
      </MapContainer>
    </div>
  );
};

export default MapView;
