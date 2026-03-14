import { type FC } from 'react';
import { Marker, Popup } from 'react-leaflet';
import L from 'leaflet';

interface RotatingMarkerProps {
  position: [number, number];
  rotation: number;
  callsign: string;
  telemetry: {
    origin: string;
    altitude: number | null;
    velocity: number | null;
    verticalRate: number | null;
  };
}

const RotatingMarker: FC<RotatingMarkerProps> = ({ position, rotation, callsign, telemetry }) => {
  const icon = L.divIcon({
    className: 'bg-transparent',
    html: `
      <div style="transform: rotate(${rotation}deg); width: 32px; height: 32px; display: flex; items-center; justify-center;">
        <svg viewBox="0 0 24 24" fill="currentColor" class="text-primary w-8 h-8 drop-shadow-md">
          <path d="M21,16 L21,14 L13,9 L13,3.5 C13,2.67 12.33,2 11.5,2 C10.67,2 10,2.67 10,3.5 L10,9 L2,14 L2,16 L10,13.5 L10,18 L8,19.5 L8,21 L11.5,20 L15,21 L15,19.5 L13,18 L13,13.5 L21,16 Z" />
        </svg>
      </div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
  });

  return (
    <Marker position={position} icon={icon}>
      <Popup>
        <div className="p-1 min-w-40">
          <h3 className="text-lg font-bold border-b border-gray-100 pb-1 mb-2 text-primary">{callsign}</h3>
          <div className="space-y-1 text-xs">
            <p><span className="font-bold text-gray-500 uppercase tracking-tighter">Origin:</span> {telemetry.origin}</p>
            <p><span className="font-bold text-gray-500 uppercase tracking-tighter">Altitude:</span> {telemetry.altitude !== null ? `${Math.round(telemetry.altitude)} m` : 'N/A'}</p>
            <p><span className="font-bold text-gray-500 uppercase tracking-tighter">Velocity:</span> {telemetry.velocity !== null ? `${Math.round(telemetry.velocity * 3.6)} km/h` : 'N/A'}</p>
            <p><span className="font-bold text-gray-500 uppercase tracking-tighter">Vert Rate:</span> 
              <span className={telemetry.verticalRate && telemetry.verticalRate > 0 ? 'text-green-600' : telemetry.verticalRate && telemetry.verticalRate < 0 ? 'text-orange-600' : ''}>
                {telemetry.verticalRate !== null ? ` ${telemetry.verticalRate} m/s` : ' 0 m/s'}
              </span>
            </p>
          </div>
        </div>
      </Popup>
    </Marker>
  );
};

export default RotatingMarker;
