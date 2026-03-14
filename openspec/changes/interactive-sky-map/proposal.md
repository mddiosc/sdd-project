## Why

Currently, flight data is only presented in a list format, which makes it difficult to understand the geographic distribution and spatial relationships of active flights. An interactive map will provide a professional, visual radar experience that is standard in aviation applications.

## What Changes

- **New Live Radar Map**: A dedicated page featuring an interactive map (using Leaflet) that shows all active flights as icons.
- **Directional Aircraft Icons**: Markers will rotate based on the aircraft's `true_track` telemetry.
- **Flight Detail Popups**: Clicking a marker will show a popup with real-time telemetry (Callsign, Altitude, Velocity, etc.).
- **Auto-Refresh Integration**: The map will synchronize with the existing OpenSky Network API data fetch cycle.

## Capabilities

### New Capabilities
- `sky-map`: Interactive geographic visualization of real-time flight data with directional markers and telemetry popups.

### Modified Capabilities
- None: This is a purely additive feature.

## Impact

- **New Dependencies**: `leaflet`, `react-leaflet`, and their respective types.
- **New Components**: `FlightMap`, `RotatingMarker`.
- **New Page**: `/radar-map` route.
- **API**: Uses the existing `useGetStatesAll` hook.
