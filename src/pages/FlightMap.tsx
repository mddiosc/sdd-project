import { useMemo, type FC } from 'react';
import { MapContainer, TileLayer, ZoomControl } from 'react-leaflet';
import { useGetStatesAll } from '../api/generated/default/default';
import RotatingMarker from '../components/RotatingMarker';
import Skeleton from '../components/Skeleton';

const FlightMap: FC = () => {
  // Fetch data every 10 seconds
  const { data, isLoading, error } = useGetStatesAll(undefined, {
    query: {
      refetchInterval: 10000,
    }
  });

  const flights = useMemo(() => {
    if (!data?.states) return [];
    
    return data.states
      .map((state) => ({
        icao24: state[0] as string,
        callsign: (state[1] as string | undefined)?.trim() || 'N/A',
        originCountry: state[2] as string,
        longitude: state[5] as number,
        latitude: state[6] as number,
        baroAltitude: state[7] as number,
        onGround: state[8] as boolean,
        velocity: state[9] as number,
        trueTrack: state[10] as number,
        verticalRate: state[11] as number,
      }))
      .filter(f => !f.onGround && f.latitude !== null && f.longitude !== null)
      .slice(0, 100); // More markers on map than in list
  }, [data]);

  if (error) {
    return (
      <div className="h-[600px] w-full flex items-center justify-center bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800 rounded-3xl">
        <div className="text-center">
          <h3 className="text-xl font-bold text-red-600 dark:text-red-400 mb-2">Map loading error</h3>
          <p className="text-gray-600 dark:text-gray-400">Unable to connect to flight telemetry service.</p>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="h-[600px] w-full relative overflow-hidden rounded-3xl border border-gray-100 dark:border-gray-800">
        <Skeleton className="absolute inset-0 h-full w-full rounded-none" />
        <div className="absolute inset-0 flex items-center justify-center bg-white/50 dark:bg-black/50 z-10">
          <p className="font-bold text-lg animate-pulse">Initializing Global Radar...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-[600px] w-full rounded-3xl overflow-hidden border border-gray-100 dark:border-gray-800 shadow-2xl relative animate-in zoom-in-95 duration-500">
      <MapContainer 
        center={[20, 0]} 
        zoom={2} 
        scrollWheelZoom={true} 
        className="h-full w-full"
        zoomControl={false}
        preferCanvas={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          className="dark:invert dark:hue-rotate-180 dark:brightness-95 dark:contrast-90"
        />
        <ZoomControl position="bottomright" />
        
        {flights.map((flight) => (
          <RotatingMarker
            key={flight.icao24}
            position={[flight.latitude, flight.longitude]}
            rotation={flight.trueTrack || 0}
            callsign={flight.callsign}
            telemetry={{
              origin: flight.originCountry,
              altitude: flight.baroAltitude,
              velocity: flight.velocity,
              verticalRate: flight.verticalRate,
            }}
          />
        ))}
      </MapContainer>
      
      <div className="absolute top-4 left-4 z-[1000] bg-white/90 dark:bg-gray-900/90 backdrop-blur-md px-4 py-2 rounded-full border border-gray-200 dark:border-gray-800 shadow-lg text-xs font-bold flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-green-500 animate-ping" />
        {flights.length} AIRCRAFT TRACKED
      </div>
    </div>
  );
};

export default FlightMap;
