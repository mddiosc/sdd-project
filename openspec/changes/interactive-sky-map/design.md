## Context

The application currently displays flight data in a grid/list format. We want to add a geographic visualization layer using Leaflet, which is a lightweight and robust library for interactive maps.

## Goals / Non-Goals

**Goals:**
- Provide a full-screen interactive map to visualize flight positions.
- Use directional icons that rotate based on the `true_track` telemetry.
- Support Dark Mode through custom tile layers or CSS filters.
- Maintain high performance when rendering multiple aircraft markers.

**Non-Goals:**
- Implementing a 3D globe view (e.g., Cesium).
- Historical flight path visualization (only real-time positions for now).
- Offline map support.

## Decisions

- **Library Choice**: `react-leaflet` over Google Maps or Mapbox due to its open-source nature, ease of integration with React 19, and sufficient feature set for 2D radar visualization.
- **Rendering Mode**: Use Leaflet's `preferCanvas: true` to ensure smooth performance with 50+ markers.
- **Icon Strategy**: Custom SVG icons for aircraft, wrapped in a `div` that applies a CSS `transform: rotate()` based on the flight's heading.
- **Tile Layer**: Use OpenStreetMap as the base layer, applying a CSS filter (`invert(100%) hue-rotate(180deg) brightness(95%) contrast(90%)`) when Dark Mode is active to match the application's aesthetic without requiring a premium dark tile provider.

## Risks / Trade-offs

- **[Risk] Performance with many markers** → **[Mitigation]** Use `preferCanvas` and limit the initial render to 50-100 flights.
- **[Risk] API Rate Limiting** → **[Mitigation]** Leverage the existing 10s refresh interval from TanStack Query.
- **[Risk] Asset Loading** → **[Mitigation]** Use lightweight SVG icons for aircraft markers.
