# StratoWatch US — Satellite Radar & Live Climate Dashboard
https://stratowatch.netlify.app/
A free, zero-API-key interactive weather and climate dashboard for the United States. It combines satellite/terrain/street basemaps, animated radar tiles, live NWS severe weather polygons, click-anywhere live forecasts, and 30/60/90-day probabilistic climate outlooks.

## Features

- **Basemap Switcher (No API Key):** Switch between **Satellite** (Esri World Imagery + reference labels), **Terrain** (OpenTopoMap), and **Street** (OpenStreetMap).
- **Live Weather & Disaster Overlays:**
  - **Doppler Radar:** Animated past-to-nowcast radar timeline with play/pause and scrubber (`RainViewer`).
  - **NWS Severe Alerts:** Color-coded polygons for Tornado/Severe Storms, Hurricanes/Fire, Winter/Snow, and Flood/Rain (`api.weather.gov`).
  - **US State Borders:** GeoJSON state boundary overlay.
  - **Jet Stream / Wind, Humidity Zones, and Temp Anomaly** toggles.
- **Click-Anywhere Inspector:** Click any city pin, search by city/region, or click anywhere on the map to fetch live temperature, feels-like, humidity, wind, pressure, point NWS alerts, a 12-hour trend chart, and a 7-day forecast (`Open-Meteo`).
- **1–3 Month Long-Range Outlook:** Toggle between **30**, **60**, and **90-day** probabilistic temperature/precipitation bars, climate driver notes, and projected vs. historical temperature charts.

## Data Sources

- **Basemaps:** Esri World Imagery & Reference labels, OpenTopoMap, OpenStreetMap
- **Radar:** RainViewer public weather maps API
- **Alerts:** National Weather Service (NWS) active alerts API (`api.weather.gov`)
- **Point Forecasts:** Open-Meteo forecast API (`api.open-meteo.com`)
- **State Boundaries:** PublicaMundi US states GeoJSON

## Run Locally

1. Save the single-file dashboard as `index.html`.
2. Open `index.html` in any modern browser (or serve the folder with a local static server such as `npx serve .` or `python -m http.server`).

## Deploy to Netlify

1. Place `index.html` inside a folder (or keep it ready on disk).
2. Go to [app.netlify.com/drop](https://app.netlify.com/drop) (or use **Drop new files** in an existing project).
3. Drop the file/folder to publish.
4. If updating an existing deploy, do a hard refresh (`Ctrl+Shift+R` / `Cmd+Shift+R`) to bypass cached tiles.

## Notes

- Public free tile and API endpoints can occasionally rate-limit or experience temporary outages; fallback UI states are included where practical.
- Long-range 30/60/90-day outlook panels use pre-modeled anomaly data for display.
