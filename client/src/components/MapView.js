import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';

// Fix Leaflet default marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const numberedIcon = (n) =>
  L.divIcon({
    className: '',
    html: `<div style="
      width:28px;height:28px;border-radius:50%;
      background:#c2410c;color:#fff;
      display:flex;align-items:center;justify-content:center;
      font-size:11px;font-weight:700;font-family:Inter,sans-serif;
      box-shadow:0 2px 8px rgba(0,0,0,.3);
      border:2px solid #fff;
    ">${n}</div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  });

function FitBounds({ positions }) {
  const map = useMap();
  useEffect(() => {
    if (positions.length > 1) {
      map.fitBounds(positions, { padding: [40, 40] });
    } else if (positions.length === 1) {
      map.setView(positions[0], 10);
    }
  }, [map, positions]);
  return null;
}

export default function MapView({ mapRoute = [], center, zoom = 6 }) {
  const sorted = [...mapRoute].sort((a, b) => a.order - b.order);
  const positions = sorted.map((p) => [p.lat, p.lng]);
  const defaultCenter = positions[0] || (center ? [center.lat, center.lng] : [20, 0]);

  return (
    <MapContainer
      center={defaultCenter}
      zoom={zoom}
      style={{ height: '420px', width: '100%', borderRadius: '12px', zIndex: 0 }}
      scrollWheelZoom={false}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://openstreetmap.org">OpenStreetMap</a>'
      />
      {positions.length > 1 && (
        <Polyline
          positions={positions}
          pathOptions={{ color: '#c2410c', weight: 3, dashArray: '6 4', opacity: 0.8 }}
        />
      )}
      {sorted.map((stop, i) => (
        <Marker key={i} position={[stop.lat, stop.lng]} icon={numberedIcon(i + 1)}>
          <Popup>
            <strong style={{ fontFamily: 'Playfair Display, serif' }}>Stop {i + 1}</strong>
            <br />
            {stop.name}
          </Popup>
        </Marker>
      ))}
      <FitBounds positions={positions} />
    </MapContainer>
  );
}
