## 1. Environment Setup

- [ ] 1.1 Install dependencies: `leaflet`, `react-leaflet`, `@types/leaflet`
- [ ] 1.2 Add Leaflet CSS import to `src/index.css`

## 2. Component Implementation

- [ ] 2.1 Create `RotatingMarker` component to handle SVG aircraft icon rotation
- [ ] 2.2 Implement `FlightMap` component using `react-leaflet` and `MapContainer`
- [ ] 2.3 Integrate `useGetStatesAll` hook into `FlightMap` to fetch and render aircraft markers
- [ ] 2.4 Add `Popup` to markers showing detailed telemetry

## 3. Integration & Styling

- [ ] 3.1 Register `/radar-map` route in `App.tsx`
- [ ] 3.2 Add link to Radar Map in `Header.tsx`
- [ ] 3.3 Implement Dark Mode tile layer filter in `src/index.css`
- [ ] 3.4 Verify performance with 50+ markers
