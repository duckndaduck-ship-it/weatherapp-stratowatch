// Sample US Cities Dataset (with fallback alerts, hourly & 7-day data)
const CITIES = [
  {
    name: "Louisville, KY", region: "Ohio Valley", lat: 38.2527, lon: -85.7585,
    temp: 39, feels: 32, condition: "Winter Mix / Breezy",
    alerts: [
      { title: "Winter Weather Advisory", severity: "moderate", desc: "Light snow and sleet accumulation up to 1–2 inches expected through evening commute. Slick bridges possible." }
    ],
    hourly: [39, 40, 38, 36, 33, 30, 28, 26],
    daily: [
      { day: "Tue", low: 26, high: 40, precip: "75%" },
      { day: "Wed", low: 22, high: 36, precip: "20%" },
      { day: "Thu", low: 24, high: 42, precip: "10%" },
      { day: "Fri", low: 31, high: 49, precip: "35%" },
      { day: "Sat", low: 35, high: 52, precip: "60%" },
      { day: "Sun", low: 29, high: 43, precip: "25%" },
      { day: "Mon", low: 27, high: 41, precip: "15%" }
    ]
  },
  {
    name: "Chicago, IL", region: "Upper Midwest", lat: 41.8781, lon: -87.6298,
    temp: 28, feels: 18, condition: "Light Snow / Windy",
    alerts: [
      { title: "Winter Storm Warning", severity: "severe", desc: "Blowing snow and wind gusts up to 40 mph causing reduced visibility along I-90 and I-94." }
    ],
    hourly: [28, 27, 25, 23, 22, 21, 19, 18],
    daily: [
      { day: "Tue", low: 18, high: 28, precip: "85%" },
      { day: "Wed", low: 14, high: 25, precip: "30%" },
      { day: "Thu", low: 19, high: 31, precip: "15%" },
      { day: "Fri", low: 24, high: 35, precip: "25%" },
      { day: "Sat", low: 22, high: 32, precip: "40%" },
      { day: "Sun", low: 17, high: 29, precip: "20%" },
      { day: "Mon", low: 16, high: 27, precip: "10%" }
    ]
  },
  {
    name: "Dallas, TX", region: "Southern Plains", lat: 32.7767, lon: -96.7970,
    temp: 64, feels: 64, condition: "Mostly Cloudy / Storms",
    alerts: [
      { title: "Severe Thunderstorm Watch", severity: "severe", desc: "Isolated strong thunderstorms capable of 60 mph gusts and quarter-size hail through 9 PM CST." }
    ],
    hourly: [64, 66, 65, 61, 56, 52, 49, 47],
    daily: [
      { day: "Tue", low: 47, high: 66, precip: "70%" },
      { day: "Wed", low: 41, high: 58, precip: "10%" },
      { day: "Thu", low: 43, high: 62, precip: "5%" },
      { day: "Fri", low: 48, high: 68, precip: "15%" },
      { day: "Sat", low: 52, high: 70, precip: "30%" },
      { day: "Sun", low: 46, high: 63, precip: "20%" },
      { day: "Mon", low: 44, high: 61, precip: "10%" }
    ]
  },
  {
    name: "Miami, FL", region: "Southeast", lat: 25.7617, lon: -80.1918,
    temp: 77, feels: 79, condition: "Partly Cloudy / Breezy",
    alerts: [],
    hourly: [77, 79, 80, 78, 75, 73, 72, 71],
    daily: [
      { day: "Tue", low: 71, high: 80, precip: "20%" },
      { day: "Wed", low: 70, high: 79, precip: "15%" },
      { day: "Thu", low: 72, high: 81, precip: "25%" },
      { day: "Fri", low: 73, high: 82, precip: "30%" },
      { day: "Sat", low: 71, high: 79, precip: "40%" },
      { day: "Sun", low: 69, high: 77, precip: "20%" },
      { day: "Mon", low: 68, high: 76, precip: "10%" }
    ]
  },
  {
    name: "Denver, CO", region: "Mountain West", lat: 39.7392, lon: -104.9903,
    temp: 44, feels: 39, condition: "Clear / Crisp",
    alerts: [],
    hourly: [44, 47, 46, 40, 34, 29, 25, 22],
    daily: [
      { day: "Tue", low: 22, high: 47, precip: "5%" },
      { day: "Wed", low: 24, high: 50, precip: "10%" },
      { day: "Thu", low: 20, high: 42, precip: "35%" },
      { day: "Fri", low: 18, high: 38, precip: "50%" },
      { day: "Sat", low: 21, high: 44, precip: "15%" },
      { day: "Sun", low: 25, high: 49, precip: "5%" },
      { day: "Mon", low: 26, high: 51, precip: "5%" }
    ]
  },
  {
    name: "Seattle, WA", region: "Pacific Northwest", lat: 47.6062, lon: -122.3321,
    temp: 48, feels: 44, condition: "Rain Showers",
    alerts: [
      { title: "Coastal Flood Advisory", severity: "moderate", desc: "Minor tidal overflow expected during high tide along Puget Sound shorelines." }
    ],
    hourly: [48, 49, 48, 47, 46, 45, 44, 43],
    daily: [
      { day: "Tue", low: 43, high: 49, precip: "90%" },
      { day: "Wed", low: 42, high: 48, precip: "80%" },
      { day: "Thu", low: 40, high: 46, precip: "65%" },
      { day: "Fri", low: 39, high: 47, precip: "50%" },
      { day: "Sat", low: 41, high: 50, precip: "70%" },
      { day: "Sun", low: 42, high: 49, precip: "60%" },
      { day: "Mon", low: 40, high: 47, precip: "55%" }
    ]
  },
  {
    name: "New York, NY", region: "Northeast", lat: 40.7128, lon: -74.0060,
    temp: 42, feels: 35, condition: "Overcast / Breezy",
    alerts: [],
    hourly: [42, 43, 41, 39, 37, 35, 34, 32],
    daily: [
      { day: "Tue", low: 32, high: 43, precip: "30%" },
      { day: "Wed", low: 30, high: 40, precip: "20%" },
      { day: "Thu", low: 33, high: 45, precip: "45%" },
      { day: "Fri", low: 36, high: 48, precip: "60%" },
      { day: "Sat", low: 31, high: 41, precip: "15%" },
      { day: "Sun", low: 29, high: 39, precip: "10%" },
      { day: "Mon", low: 31, high: 42, precip: "20%" }
    ]
  },
  {
    name: "Los Angeles, CA", region: "Southwest", lat: 34.0522, lon: -118.2437,
    temp: 66, feels: 66, condition: "Sunny & Mild",
    alerts: [],
    hourly: [66, 69, 70, 68, 63, 58, 55, 53],
    daily: [
      { day: "Tue", low: 53, high: 70, precip: "0%" },
      { day: "Wed", low: 54, high: 71, precip: "0%" },
      { day: "Thu", low: 52, high: 68, precip: "5%" },
      { day: "Fri", low: 51, high: 66, precip: "15%" },
      { day: "Sat", low: 52, high: 68, precip: "10%" },
      { day: "Sun", low: 53, high: 70, precip: "0%" },
      { day: "Mon", low: 54, high: 72, precip: "0%" }
    ]
  }
];

const OUTLOOK_DATA = {
  30: {
    temp: [ { label: "Above Normal", pct: 48, color: "#f97316" }, { label: "Near Normal", pct: 32, color: "#94a3b8" }, { label: "Below Normal", pct: 20, color: "#38bdf8" } ],
    precip: [ { label: "Above Normal", pct: 52, color: "#22c55e" }, { label: "Near Normal", pct: 30, color: "#94a3b8" }, { label: "Below Normal", pct: 18, color: "#eab308" } ],
    confidence: "Confidence: High",
    driver: "ENSO Phase: Weak La Niña",
    summary: "An active northern storm track favors wetter-than-normal conditions across the Ohio Valley and Pacific Northwest, with milder surges across the Southern Plains and Southeast.",
    labels: ["Wk 1", "Wk 2", "Wk 3", "Wk 4"],
    projected: [41, 44, 43, 47],
    historical: [38, 39, 41, 43]
  },
  60: {
    temp: [ { label: "Above Normal", pct: 44, color: "#f97316" }, { label: "Near Normal", pct: 34, color: "#94a3b8" }, { label: "Below Normal", pct: 22, color: "#38bdf8" } ],
    precip: [ { label: "Above Normal", pct: 46, color: "#22c55e" }, { label: "Near Normal", pct: 35, color: "#94a3b8" }, { label: "Below Normal", pct: 19, color: "#eab308" } ],
    confidence: "Confidence: Moderate-High",
    driver: "ENSO Phase: Weak La Niña / Positive AO",
    summary: "Seasonal ensembles suggest continued warmth anomalies along the Gulf and East Coasts with periodic cold intrusions into the Upper Midwest.",
    labels: ["Month 1 Early", "Month 1 Late", "Month 2 Early", "Month 2 Late"],
    projected: [42, 46, 49, 53],
    historical: [39, 42, 45, 49]
  },
  90: {
    temp: [ { label: "Above Normal", pct: 42, color: "#f97316" }, { label: "Near Normal", pct: 35, color: "#94a3b8" }, { label: "Below Normal", pct: 23, color: "#38bdf8" } ],
    precip: [ { label: "Above Normal", pct: 40, color: "#22c55e" }, { label: "Near Normal", pct: 36, color: "#94a3b8" }, { label: "Below Normal", pct: 24, color: "#eab308" } ],
    confidence: "Confidence: Moderate",
    driver: "ENSO Phase: Transitioning Toward Neutral",
    summary: "As La Niña gradually weakens over the 90-day window, forecast spread increases; odds lean slightly warmer than normal nationwide with near-average spring moisture.",
    labels: ["Month 1", "Month 2", "Month 3"],
    projected: [43, 51, 61],
    historical: [40, 48, 58]
  }
};

// Initialize Leaflet Map (Dark CARTO Basemap)
const map = L.map("map", { zoomControl: true }).setView([38.5, -96.0], 4);
L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
  attribution: "&copy; OpenStreetMap &copy; CARTO",
  maxZoom: 18
}).addTo(map);

// Layer Groups
const radarGroup = L.layerGroup().addTo(map);
const alertGroup = L.layerGroup().addTo(map);
const windGroup = L.layerGroup();
const tempGroup = L.layerGroup();

// Simulated Animated Radar Cells (plus live RainViewer tile hook below)
const radarBaseCells = [
  { lat: 38.4, lon: -85.5, r: 160000, color: "#38bdf8" },
  { lat: 41.9, lon: -87.8, r: 190000, color: "#818cf8" },
  { lat: 32.9, lon: -96.5, r: 150000, color: "#22c55e" },
  { lat: 47.4, lon: -122.1, r: 170000, color: "#38bdf8" }
];

function drawRadarFrame(frameIndex) {
  radarGroup.clearLayers();
  const offsetLon = (frameIndex - 6) * 0.45;
  radarBaseCells.forEach((cell) => {
    L.circle([cell.lat, cell.lon + offsetLon], {
      radius: cell.r,
      color: cell.color,
      weight: 0,
      fillColor: cell.color,
      fillOpacity: 0.28
    }).addTo(radarGroup);
  });
}
drawRadarFrame(6);

// Severe Weather Alert Polygons
const alertPolygons = [
  { coords: [[37.5, -87], [39.2, -87], [39.2, -84.2], [37.5, -84.2]], color: "#f59e0b", label: "Winter Weather Advisory" },
  { coords: [[40.8, -89.5], [43.0, -89.5], [43.0, -86.2], [40.8, -86.2]], color: "#ef4444", label: "Winter Storm Warning" },
  { coords: [[31.8, -98.2], [34.0, -98.2], [34.0, -95.2], [31.8, -95.2]], color: "#ef4444", label: "Severe Thunderstorm Watch" }
];
alertPolygons.forEach((p) => {
  L.polygon(p.coords, { color: p.color, weight: 2, fillOpacity: 0.16 }).bindTooltip(p.label).addTo(alertGroup);
});

// Jet Stream / Wind Flow Lines
L.polyline([[48, -125], [44, -108], [41, -92], [39, -78], [43, -65]], {
  color: "#38bdf8", weight: 4, dashArray: "12, 10", opacity: 0.75
}).addTo(windGroup);

// Temperature Anomaly Circles
[
  { lat: 44, lon: -92, color: "#38bdf8" },
  { lat: 28, lon: -84, color: "#f97316" },
  { lat: 33, lon: -115, color: "#f97316" }
].forEach((t) => {
  L.circle([t.lat, t.lon], { radius: 420000, stroke: false, fillColor: t.color, fillOpacity: 0.18 }).addTo(tempGroup);
});

// City Markers
CITIES.forEach((city) => {
  const marker = L.circleMarker([city.lat, city.lon], {
    radius: 7,
    fillColor: city.alerts.length ? "#ef4444" : "#38bdf8",
    color: "#ffffff",
    weight: 1.5,
    fillOpacity: 0.95
  }).addTo(map);
  marker.bindTooltip(`${city.name} • ${city.temp}°F`, { direction: "top" });
  marker.on("click", () => openInspector(city));
});

// Layer Toggles
function bindToggle(id, layer) {
  document.getElementById(id).addEventListener("change", (e) => {
    if (e.target.checked) map.addLayer(layer);
    else map.removeLayer(layer);
  });
}
bindToggle("toggleRadar", radarGroup);
bindToggle("toggleAlerts", alertGroup);
bindToggle("toggleWind", windGroup);
bindToggle("toggleTemp", tempGroup);

// Timeline Scrubber & Animation
const scrubber = document.getElementById("radarScrubber");
const timestampEl = document.getElementById("radarTimestamp");
const playBtn = document.getElementById("playPauseBtn");
let playTimer = null;

function updateTimeline(val) {
  drawRadarFrame(Number(val));
  const diffMins = (Number(val) - 6) * 20;
  timestampEl.textContent = diffMins === 0 ? "LIVE (Now)" : diffMins < 0 ? `${diffMins} min` : `+${diffMins} min`;
}
scrubber.addEventListener("input", (e) => updateTimeline(e.target.value));

playBtn.addEventListener("click", () => {
  if (playTimer) {
    clearInterval(playTimer);
    playTimer = null;
    playBtn.textContent = "▶";
  } else {
    playBtn.textContent = "⏸";
    playTimer = setInterval(() => {
      let next = (Number(scrubber.value) + 1) % 11;
      scrubber.value = next;
      updateTimeline(next);
    }, 650);
  }
});

// Inspector Drawer
let hourlyChartInstance = null;
function openInspector(city) {
  map.flyTo([city.lat, city.lon], 6, { duration: 0.8 });
  document.getElementById("inspectorDrawer").classList.remove("hidden");
  document.getElementById("inspectorRegion").textContent = city.region;
  document.getElementById("inspectorCity").textContent = city.name;
  document.getElementById("inspectorCondition").textContent = city.condition;
  document.getElementById("inspectorTemp").textContent = `${city.temp}°F`;
  document.getElementById("inspectorFeels").textContent = `Feels like ${city.feels}°F`;

  const alertsEl = document.getElementById("inspectorAlerts");
  alertsEl.innerHTML = city.alerts.length
    ? city.alerts.map((a) => `<div class="alert-card ${a.severity}"><strong>${a.title}</strong><br>${a.desc}</div>`).join("")
    : `<p class="muted">No active NWS alerts for this location.</p>`;

  const sevenDayEl = document.getElementById("sevenDayList");
  sevenDayEl.innerHTML = city.daily.map((d) =>
    `<div class="seven-day-row"><span>${d.day}</span><span style="color:#38bdf8">${d.precip} precip</span><span>${d.low}° / <strong>${d.high}°F</strong></span></div>`
  ).join("");

  const ctx = document.getElementById("hourlyChart");
  if (hourlyChartInstance) hourlyChartInstance.destroy();
  hourlyChartInstance = new Chart(ctx, {
    type: "line",
    data: {
      labels: ["9A", "11A", "1P", "3P", "5P", "7P", "9P", "11P"],
      datasets: [{
        data: city.hourly,
        borderColor: "#38bdf8",
        backgroundColor: "rgba(56,189,248,0.18)",
        fill: true,
        tension: 0.35
      }]
    },
    options: { plugins: { legend: { display: false } }, scales: { x: { ticks: { color: "#94a3b8" } }, y: { ticks: { color: "#94a3b8" } } } }
  });
}

document.getElementById("closeDrawer").addEventListener("click", () => {
  document.getElementById("inspectorDrawer").classList.add("hidden");
});

// Search Autocomplete
const searchInput = document.getElementById("citySearch");
const searchResults = document.getElementById("searchResults");

searchInput.addEventListener("input", () => {
  const q = searchInput.value.trim().toLowerCase();
  if (!q) {
    searchResults.classList.add("hidden");
    return;
  }
  const matches = CITIES.filter((c) => c.name.toLowerCase().includes(q) || c.region.toLowerCase().includes(q));
  searchResults.innerHTML = matches.length
    ? matches.map((m) => `<div class="search-item" data-name="${m.name}"><span>${m.name}</span><span class="muted">${m.temp}°F</span></div>`).join("")
    : `<div class="search-item muted">No matching cities</div>`;
  searchResults.classList.remove("hidden");

  searchResults.querySelectorAll(".search-item[data-name]").forEach((el) => {
    el.addEventListener("click", () => {
      const city = CITIES.find((c) => c.name === el.dataset.name);
      if (city) openInspector(city);
      searchInput.value = "";
      searchResults.classList.add("hidden");
    });
  });
});

// Mode Switch (Live Radar <-> Long-Range Outlook)
const btnRadarMode = document.getElementById("btnRadarMode");
const btnOutlookMode = document.getElementById("btnOutlookMode");
const outlookPanel = document.getElementById("outlookPanel");

btnRadarMode.addEventListener("click", () => {
  btnRadarMode.classList.add("active");
  btnOutlookMode.classList.remove("active");
  outlookPanel.classList.add("hidden");
});

btnOutlookMode.addEventListener("click", () => {
  btnOutlookMode.classList.add("active");
  btnRadarMode.classList.remove("active");
  outlookPanel.classList.remove("hidden");
  renderOutlook(30);
});

// Long-Range Outlook Renderer
let outlookChartInstance = null;
function renderOutlook(days) {
  const d = OUTLOOK_DATA[days];
  const makeBars = (items) => items.map((i) => `
    <div class="prob-item">
      <div class="prob-label"><span>${i.label}</span><strong>${i.pct}%</strong></div>
      <div class="prob-track"><div class="prob-fill" style="width:${i.pct}%;background:${i.color}"></div></div>
    </div>`).join("");

  document.getElementById("tempProbChart").innerHTML = makeBars(d.temp);
  document.getElementById("precipProbChart").innerHTML = makeBars(d.precip);
  document.getElementById("confidenceBadge").textContent = d.confidence;
  document.getElementById("ensoDriver").textContent = d.driver;
  document.getElementById("driverSummary").textContent = d.summary;

  const ctx = document.getElementById("outlookChart");
  if (outlookChartInstance) outlookChartInstance.destroy();
  outlookChartInstance = new Chart(ctx, {
    type: "line",
    data: {
      labels: d.labels,
      datasets: [
        { label: "Projected Avg (°F)", data: d.projected, borderColor: "#f97316", tension: 0.3 },
        { label: "Historical Avg (°F)", data: d.historical, borderColor: "#94a3b8", borderDash: [6, 4], tension: 0.3 }
      ]
    },
    options: {
      plugins: { legend: { labels: { color: "#cbd5e1" } } },
      scales: { x: { ticks: { color: "#94a3b8" } }, y: { ticks: { color: "#94a3b8" } } }
    }
  });
}

document.querySelectorAll(".horizon-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".horizon-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderOutlook(Number(btn.dataset.days));
  });
});

// Open Louisville by default
openInspector(CITIES[0]);