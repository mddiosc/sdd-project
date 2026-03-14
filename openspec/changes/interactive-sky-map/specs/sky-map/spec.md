## ADDED Requirements

### Requirement: Geographic Flight Visualization
The system SHALL display an interactive map showing the real-time position of all aircraft retrieved from the OpenSky Network API.

#### Scenario: Visualizing flights on map
- **WHEN** the user navigates to the Radar Map page
- **THEN** the system SHALL render a Leaflet map with markers for all active flights

### Requirement: Directional Aircraft Markers
The system SHALL use aircraft icons for map markers and rotate them to match the aircraft's current heading (`true_track`).

#### Scenario: Marker rotation
- **WHEN** an aircraft has a `true_track` value (e.g., 90 degrees)
- **THEN** the corresponding map icon SHALL be rotated by that exact degree (e.g., pointing East)

### Requirement: Telemetry Detail Popup
The system SHALL display a popup with detailed flight telemetry when a user clicks on an aircraft marker.

#### Scenario: Viewing flight details
- **WHEN** the user clicks on an aircraft marker
- **THEN** a popup SHALL appear showing: Callsign, Origin Country, Altitude, and Velocity.
