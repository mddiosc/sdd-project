import { useState, useMemo, type FC } from 'react';
import { useGetStatesAll } from '../api/generated/default/default';
import Skeleton from '../components/Skeleton';
import Input from '../components/Input';

const LiveFlightDashboard: FC = () => {
  const [search, setSearch] = useState('');
  
  // Fetch data every 10 seconds (OpenSky default for anonymous users)
  const { data, isLoading, error } = useGetStatesAll(undefined, {
    query: {
      refetchInterval: 10000,
    }
  });

  const flights = useMemo(() => {
    if (!data?.states) return [];
    
    // Map array-based state to objects
    return data.states.map((state: any[]) => ({
      icao24: state[0],
      callsign: state[1]?.trim() || 'N/A',
      origin_country: state[2],
      longitude: state[5],
      latitude: state[6],
      baro_altitude: state[7],
      on_ground: state[8],
      velocity: state[9],
      true_track: state[10],
      vertical_rate: state[11],
    }))
    .filter(f => !f.on_ground) // Only show flights in the air
    .filter(f => f.callsign.toLowerCase().includes(search.toLowerCase()))
    .slice(0, 50); // Limit to 50 for performance
  }, [data, search]);

  if (error) {
    return (
      <div className="p-8 text-center bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800 rounded-2xl">
        <h3 className="text-xl font-bold text-red-600 dark:text-red-400 mb-2">Error loading flight data</h3>
        <p className="text-gray-600 dark:text-gray-400">The OpenSky API might be temporarily unavailable. Please try again later.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <h2 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            Live Flight <span className="text-primary">Radar</span>
          </h2>
          <p className="text-lg text-gray-500 dark:text-gray-400 max-w-2xl">
            Real-time tracking of commercial flights across the globe using OpenSky Network data.
          </p>
        </div>
        <div className="w-full md:w-80">
          <Input 
            placeholder="Search by callsign (e.g. IBE...)" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading ? (
          Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="p-6 border border-gray-100 dark:border-gray-800 rounded-3xl bg-white dark:bg-gray-900/50 space-y-4">
              <Skeleton className="h-6 w-1/2" />
              <div className="grid grid-cols-2 gap-4">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
              </div>
            </div>
          ))
        ) : flights.length > 0 ? (
          flights.map((flight) => (
            <div 
              key={flight.icao24} 
              className="p-6 border border-gray-100 dark:border-gray-800 rounded-3xl bg-white dark:bg-gray-900/50 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 group"
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl font-black text-gray-900 dark:text-white group-hover:text-primary transition-colors">
                    {flight.callsign}
                  </h3>
                  <p className="text-xs font-mono text-gray-400 dark:text-gray-500 uppercase tracking-widest mt-1">
                    ICAO24: {flight.icao24}
                  </p>
                </div>
                <div className="px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider">
                  In Flight
                </div>
              </div>

              <div className="grid grid-cols-2 gap-y-4 gap-x-6">
                <div>
                  <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-0.5">Origin</p>
                  <p className="text-sm font-semibold truncate" title={flight.origin_country}>
                    {flight.origin_country}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-0.5">Altitude</p>
                  <p className="text-sm font-semibold">
                    {flight.baro_altitude ? `${Math.round(flight.baro_altitude)} m` : 'N/A'}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-0.5">Velocity</p>
                  <p className="text-sm font-semibold">
                    {flight.velocity ? `${Math.round(flight.velocity * 3.6)} km/h` : 'N/A'}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-0.5">Vertical Rate</p>
                  <p className={`text-sm font-semibold ${flight.vertical_rate > 0 ? 'text-green-500' : flight.vertical_rate < 0 ? 'text-orange-500' : ''}`}>
                    {flight.vertical_rate ? `${flight.vertical_rate} m/s` : '0 m/s'}
                  </p>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-20 text-center">
            <p className="text-gray-500 dark:text-gray-400 text-lg">No flights found matching "{search}"</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LiveFlightDashboard;
