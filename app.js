"use strict";

const metro = {
  "1": {
    name: "Linea 1",
    color: "#e95b9a",
    terminals: ["Pantitlan", "Observatorio"],
    stations: ["Pantitlan", "Zaragoza", "Gomez Farias", "Boulevard Puerto Aereo", "Balbuena", "Moctezuma", "San Lazaro", "Candelaria", "Merced", "Pino Suarez", "Isabel la Catolica", "Salto del Agua", "Balderas", "Cuauhtemoc", "Insurgentes", "Sevilla", "Chapultepec", "Juanacatlan", "Tacubaya", "Observatorio"]
  },
  "2": {
    name: "Linea 2",
    color: "#006bb6",
    terminals: ["Taxquena", "Cuatro Caminos"],
    stations: ["Taxquena", "General Anaya", "Ermita", "Portales", "Nativitas", "Villa de Cortes", "Xola", "Viaducto", "Chabacano", "San Antonio Abad", "Pino Suarez", "Zocalo / Tenochtitlan", "Allende", "Bellas Artes", "Hidalgo", "Revolucion", "San Cosme", "Normal", "Colegio Militar", "Popotla", "Cuitlahuac", "Tacuba", "Panteones", "Cuatro Caminos"]
  },
  "3": {
    name: "Linea 3",
    color: "#9b8a1a",
    terminals: ["Universidad", "Indios Verdes"],
    stations: ["Universidad", "Copilco", "Miguel Angel de Quevedo", "Viveros / Derechos Humanos", "Coyoacan", "Zapata", "Division del Norte", "Eugenia", "Etiopia / Plaza de la Transparencia", "Centro Medico", "Hospital General", "Ninos Heroes", "Balderas", "Juarez", "Hidalgo", "Guerrero", "Tlatelolco", "La Raza", "Potrero", "Deportivo 18 de Marzo", "Indios Verdes"]
  },
  "4": {
    name: "Linea 4",
    color: "#74c9c3",
    terminals: ["Santa Anita", "Martin Carrera"],
    stations: ["Santa Anita", "Jamaica", "Fray Servando", "Candelaria", "Morelos", "Canal del Norte", "Consulado", "Bondojito", "Talisman", "Martin Carrera"]
  },
  "5": {
    name: "Linea 5",
    color: "#f4c542",
    terminals: ["Pantitlan", "Politecnico"],
    stations: ["Pantitlan", "Hangares", "Terminal Aerea", "Oceania", "Aragon", "Eduardo Molina", "Consulado", "Valle Gomez", "Misterios", "La Raza", "Autobuses del Norte", "Instituto del Petroleo", "Politecnico"]
  },
  "6": {
    name: "Linea 6",
    color: "#d82028",
    terminals: ["El Rosario", "Martin Carrera"],
    stations: ["El Rosario", "Tezozomoc", "Azcapotzalco", "Ferreria / Arena Ciudad de Mexico", "Norte 45", "Vallejo", "Instituto del Petroleo", "Lindavista", "Deportivo 18 de Marzo", "La Villa-Basilica", "Martin Carrera"]
  },
  "7": {
    name: "Linea 7",
    color: "#f08b2f",
    terminals: ["El Rosario", "Barranca del Muerto"],
    stations: ["El Rosario", "Aquiles Serdan", "Camarones", "Refineria", "Tacuba", "San Joaquin", "Polanco", "Auditorio", "Constituyentes", "Tacubaya", "San Pedro de los Pinos", "San Antonio", "Mixcoac", "Barranca del Muerto"]
  },
  "8": {
    name: "Linea 8",
    color: "#00855a",
    terminals: ["Garibaldi / Lagunilla", "Constitucion de 1917"],
    stations: ["Garibaldi / Lagunilla", "Bellas Artes", "San Juan de Letran", "Salto del Agua", "Doctores", "Obrera", "Chabacano", "La Viga", "Santa Anita", "Coyuya", "Iztacalco", "Apatlaco", "Aculco", "Escuadron 201", "Atlalilco", "Iztapalapa", "Cerro de la Estrella", "UAM-I", "Constitucion de 1917"]
  },
  "9": {
    name: "Linea 9",
    color: "#5b2b82",
    terminals: ["Pantitlan", "Tacubaya"],
    stations: ["Pantitlan", "Puebla", "Ciudad Deportiva", "Velodromo", "Mixiuhca", "Jamaica", "Chabacano", "Lazaro Cardenas", "Centro Medico", "Chilpancingo", "Patriotismo", "Tacubaya"]
  },
  "12": {
    name: "Linea 12",
    color: "#c69c30",
    terminals: ["Mixcoac", "Tlahuac"],
    stations: ["Mixcoac", "Insurgentes Sur", "Hospital 20 de Noviembre", "Zapata", "Parque de los Venados", "Eje Central", "Ermita", "Mexicaltzingo", "Atlalilco", "Culhuacan", "San Andres Tomatlan", "Lomas Estrella", "Calle 11", "Periferico Oriente", "Tezonco", "Olivos", "Nopalera", "Zapotitlan", "Tlaltenco", "Tlahuac"]
  },
  "A": {
    name: "Linea A",
    color: "#8a2d2f",
    terminals: ["Pantitlan", "La Paz"],
    stations: ["Pantitlan", "Agricola Oriental", "Canal de San Juan", "Tepalcates", "Guelatao", "Penon Viejo", "Acatitla", "Santa Marta", "Los Reyes", "La Paz"]
  },
  "B": {
    name: "Linea B",
    color: "#a6a8ab",
    terminals: ["Buenavista", "Ciudad Azteca"],
    stations: ["Buenavista", "Guerrero", "Garibaldi / Lagunilla", "Lagunilla", "Tepito", "Morelos", "San Lazaro", "Ricardo Flores Magon", "Romero Rubio", "Oceania", "Deportivo Oceania", "Bosque de Aragon", "Villa de Aragon", "Nezahualcoyotl", "Impulsora", "Rio de los Remedios", "Muzquiz", "Ecatepec", "Olimpica", "Plaza Aragon", "Ciudad Azteca"]
  }
};

const state = {
  originLine: "7",
  destinationLine: "3",
  originIndex: 13,
  destinationIndex: 18,
  alternatives: [],
  route: [],
  currentPathIndex: 0,
  previousNode: null,
  active: false,
  lastMessage: "",
  stationCoordinates: new Map(),
  watchId: null,
  lastGpsStation: ""
};

const elements = {
  originLineSelect: document.querySelector("#originLineSelect"),
  destinationLineSelect: document.querySelector("#destinationLineSelect"),
  originSelect: document.querySelector("#originSelect"),
  destinationSelect: document.querySelector("#destinationSelect"),
  routeForm: document.querySelector("#routeForm"),
  currentTitle: document.querySelector("#currentTitle"),
  directionText: document.querySelector("#directionText"),
  routeSummary: document.querySelector("#routeSummary"),
  stationList: document.querySelector("#stationList"),
  currentLogo: document.querySelector("#currentLogo"),
  previousLogo: document.querySelector("#previousLogo"),
  liveRegion: document.querySelector("#liveRegion"),
  previousStation: document.querySelector("#previousStation"),
  nextStation: document.querySelector("#nextStation"),
  repeatAnnouncement: document.querySelector("#repeatAnnouncement"),
  nearestStation: document.querySelector("#nearestStation"),
  locateButton: document.querySelector("#locateButton"),
  installButton: document.querySelector("#installButton")
  ,routeChoicesPanel: document.querySelector("#routeChoicesPanel")
  ,routeChoices: document.querySelector("#routeChoices")
};

let deferredInstallPrompt = null;

function symbolForStation(name) {
  return name
    .replace(/\//g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function normalizeName(name) {
  return name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/gi, "").toLowerCase();
}

function coordinatesForStation(name) {
  const exact = state.stationCoordinates.get(normalizeName(name));
  if (exact) return exact;
  const primaryName = name.split("/")[0].trim();
  return state.stationCoordinates.get(normalizeName(primaryName)) || null;
}

function stationObjects(lineId) {
  return metro[lineId].stations.map((station, index) => {
    if (Array.isArray(station)) {
      return {
        name: station[0],
        symbol: station[1] || symbolForStation(station[0]),
        lat: station[2] || coordinatesForStation(station[0])?.lat || null,
        lon: station[3] || coordinatesForStation(station[0])?.lon || null,
        index
      };
    }

    return {
      name: station,
      symbol: symbolForStation(station),
      lat: coordinatesForStation(station)?.lat || null,
      lon: coordinatesForStation(station)?.lon || null,
      index
    };
  });
}

function populateLines() {
  const options = () => Object.entries(metro).map(([id, line]) => new Option(line.name, id));
  elements.originLineSelect.replaceChildren(...options());
  elements.destinationLineSelect.replaceChildren(...options());
  elements.originLineSelect.value = state.originLine;
  elements.destinationLineSelect.value = state.destinationLine;
  populateStations();
}

function populateStations() {
  const origins = stationObjects(state.originLine);
  const destinations = stationObjects(state.destinationLine);
  elements.originSelect.replaceChildren(...origins.map((station) => new Option(station.name, station.index)));
  elements.destinationSelect.replaceChildren(...destinations.map((station) => new Option(station.name, station.index)));
  elements.originSelect.value = String(state.originIndex);
  elements.destinationSelect.value = String(state.destinationIndex);
}

function nodeId(line, index) { return `${line}:${index}`; }

function nodeFromId(id) {
  const [line, rawIndex] = id.split(":");
  return { ...stationObjects(line)[Number(rawIndex)], line, id };
}

function buildGraph() {
  const graph = new Map();
  const byStation = new Map();
  const add = (from, to, cost, transfer = false) => graph.get(from).push({ to, cost, transfer });
  Object.keys(metro).forEach((line) => {
    stationObjects(line).forEach((station) => {
      const id = nodeId(line, station.index);
      graph.set(id, []);
      const key = normalizeName(station.name);
      if (!byStation.has(key)) byStation.set(key, []);
      byStation.get(key).push(id);
    });
  });
  Object.keys(metro).forEach((line) => {
    metro[line].stations.forEach((_, index) => {
      if (index > 0) add(nodeId(line, index), nodeId(line, index - 1), 1);
      if (index + 1 < metro[line].stations.length) add(nodeId(line, index), nodeId(line, index + 1), 1);
    });
  });
  byStation.forEach((ids) => ids.forEach((from) => ids.forEach((to) => {
    if (from !== to) add(from, to, 4, true);
  })));
  return graph;
}

function shortestPath(start, end, penalties = new Map()) {
  const graph = buildGraph();
  const distance = new Map([[start, 0]]);
  const previous = new Map();
  const queue = [{ id: start, cost: 0 }];
  while (queue.length) {
    queue.sort((a, b) => a.cost - b.cost);
    const current = queue.shift();
    if (current.cost !== distance.get(current.id)) continue;
    if (current.id === end) break;
    graph.get(current.id).forEach((edge) => {
      const extra = penalties.get(`${current.id}>${edge.to}`) || 0;
      const cost = current.cost + edge.cost + extra;
      if (cost < (distance.get(edge.to) ?? Infinity)) {
        distance.set(edge.to, cost);
        previous.set(edge.to, current.id);
        queue.push({ id: edge.to, cost });
      }
    });
  }
  if (!distance.has(end)) return [];
  const ids = [end];
  while (ids[0] !== start) ids.unshift(previous.get(ids[0]));
  return ids.map(nodeFromId);
}

function routeKey(route) { return route.map((node) => node.id).join("|"); }

function findAlternatives(start, end) {
  const results = [];
  const penalties = new Map();
  for (let attempt = 0; attempt < 10 && results.length < 3; attempt += 1) {
    const route = shortestPath(start, end, penalties);
    if (!route.length) break;
    if (!results.some((item) => routeKey(item) === routeKey(route))) results.push(route);
    for (let index = 0; index < route.length - 1; index += 1) {
      const key = `${route[index].id}>${route[index + 1].id}`;
      penalties.set(key, (penalties.get(key) || 0) + (attempt + 1) * 2);
    }
  }
  return results.sort((a, b) => routeScore(a) - routeScore(b));
}

function routeScore(route) {
  let transfers = 0;
  for (let i = 1; i < route.length; i += 1) if (route[i].line !== route[i - 1].line) transfers += 1;
  return route.length + transfers * 3;
}

function directionAt(route, position) {
  const node = route[position];
  let next = position + 1;
  while (next < route.length && route[next].line !== node.line) next += 1;
  if (next >= route.length) {
    next = position - 1;
    while (next >= 0 && route[next].line !== node.line) next -= 1;
  }
  const nextNode = route[next];
  return nextNode && nextNode.index > node.index ? metro[node.line].terminals[1] : metro[node.line].terminals[0];
}

function announce(message) {
  state.lastMessage = message;
  elements.liveRegion.textContent = "";
  window.setTimeout(() => {
    elements.liveRegion.textContent = message;
  }, 40);

  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(message);
    utterance.lang = "es-MX";
    utterance.rate = 0.95;
    window.speechSynthesis.speak(utterance);
  }
}

function updateLogo(station, previousStation, progress = 0) {
  const line = metro[station?.line || state.originLine];
  document.documentElement.style.setProperty("--station-color", line.color);
  document.documentElement.style.setProperty("--progress", String(progress));
  document.documentElement.style.setProperty("--previous-opacity", previousStation ? "0.32" : "0");
  elements.currentLogo.dataset.symbol = station ? station.symbol : "MG";
  elements.previousLogo.dataset.symbol = previousStation ? previousStation.symbol : "";
}

function render() {
  const currentStation = state.route[state.currentPathIndex] || nodeFromId(nodeId(state.originLine, state.originIndex));
  const previousStation = state.previousNode;
  const destination = state.route[state.route.length - 1];
  const nextStation = state.route[state.currentPathIndex + 1];
  const direction = state.active ? directionAt(state.route, state.currentPathIndex) : "";
  const isOneBefore = state.currentPathIndex === state.route.length - 2;

  elements.currentTitle.textContent = currentStation.name;
  elements.directionText.textContent = state.active
    ? `Viajas en ${metro[currentStation.line].name}, dirección ${direction}. ${nextStation ? `Siguiente paso: ${nextStation.name}.` : "Has llegado a tu destino."}`
    : "Elige origen y destino para activar los avisos.";
  elements.routeSummary.textContent = state.active
    ? `Ruta activa de ${state.route[0].name} a ${destination.name}. Seguimiento ${state.watchId === null ? "manual" : "automático"}.`
    : "Sin ruta activa.";

  elements.stationList.replaceChildren(
    ...state.route.map((station) => {
      const item = document.createElement("li");
      const index = state.route.indexOf(station);
      const previous = state.route[index - 1];
      item.textContent = previous && previous.line !== station.line
        ? `Transborda a ${metro[station.line].name}, dirección ${directionAt(state.route, index)}`
        : `${station.name}, ${metro[station.line].name}`;
      if (index === state.currentPathIndex) item.className = "active";
      if (index < state.currentPathIndex) item.className = "done";
      return item;
    })
  );

  updateLogo(currentStation, previousStation, isOneBefore ? 0.85 : 0.25);
}

function startRoute(event) {
  event.preventDefault();
  state.originLine = elements.originLineSelect.value;
  state.destinationLine = elements.destinationLineSelect.value;
  state.originIndex = Number(elements.originSelect.value);
  state.destinationIndex = Number(elements.destinationSelect.value);
  const start = nodeId(state.originLine, state.originIndex);
  const end = nodeId(state.destinationLine, state.destinationIndex);
  state.alternatives = findAlternatives(start, end);
  renderRouteChoices();
  announce(`Encontré ${state.alternatives.length} rutas. Elige la que prefieras.`);
}

function routeDescription(route) {
  const lines = [];
  route.forEach((node) => { if (lines[lines.length - 1] !== node.line) lines.push(node.line); });
  return `${route.length - lines.length} estaciones, ${lines.length - 1} transbordos. Líneas ${lines.join(", ")}.`;
}

function renderRouteChoices() {
  elements.routeChoicesPanel.hidden = false;
  elements.routeChoices.replaceChildren(...state.alternatives.map((route, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "route-choice";
    button.textContent = `Ruta ${index + 1}: ${routeDescription(route)}`;
    button.addEventListener("click", () => activateRoute(index));
    return button;
  }));
}

function activateRoute(index) {
  state.route = state.alternatives[index];
  state.currentPathIndex = 0;
  state.previousNode = null;
  state.active = true;
  elements.routeChoicesPanel.hidden = true;
  render();
  const current = state.route[0];
  announce(`Guía iniciada. Estás en ${current.name}, ${metro[current.line].name}, dirección ${directionAt(state.route, 0)}.`);
}

function moveStation(offset) {
  if (!state.active || state.route.length === 0) {
    announce("Primero programa tu viaje.");
    return;
  }

  let nextPosition = Math.max(0, Math.min(state.route.length - 1, state.currentPathIndex + offset));
  while (state.route[nextPosition] && state.route[nextPosition].name === state.route[state.currentPathIndex].name && nextPosition !== state.currentPathIndex) {
    nextPosition += offset;
  }
  nextPosition = Math.max(0, Math.min(state.route.length - 1, nextPosition));
  if (nextPosition === state.currentPathIndex) {
    announce(offset > 0 ? "Ya estas en el destino programado." : "Ya estas en la estacion de origen.");
    return;
  }

  state.previousNode = state.route[state.currentPathIndex];
  state.currentPathIndex = nextPosition;
  render();
  arrivalAnnouncement();
}

function arrivalAnnouncement() {
  const current = state.route[state.currentPathIndex];
  const next = state.route[state.currentPathIndex + 1];
  const destination = state.route[state.route.length - 1];

  if (state.currentPathIndex === state.route.length - 1) {
    announce(`Has llegado a ${current.name}. Baja aqui.`);
    return;
  }

  if (next && next.line !== current.line) {
    announce(`Llegaste a ${current.name}. Baja del tren y sigue las señales hacia ${metro[next.line].name}. Colócate en dirección ${directionAt(state.route, state.currentPathIndex + 1)}. La guía continuará automáticamente.`);
    return;
  }

  if (state.currentPathIndex === state.route.length - 2) {
    announce(`Llegaste a ${current.name}. La siguiente estacion es ${destination.name}. Preparate para bajar.`);
    return;
  }

  announce(`Llegaste a ${current.name}. Siguiente estacion: ${next.name}.`);
}

function distanceMeters(a, b) {
  const earth = 6371000;
  const toRad = (degrees) => degrees * Math.PI / 180;
  const deltaLat = toRad(b.lat - a.lat);
  const deltaLon = toRad(b.lon - a.lon);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const value = Math.sin(deltaLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(deltaLon / 2) ** 2;
  return earth * 2 * Math.atan2(Math.sqrt(value), Math.sqrt(1 - value));
}

function processGpsPosition(position) {
  if (!state.active) return;
  const here = { lat: position.coords.latitude, lon: position.coords.longitude };
  const candidates = state.route
    .map((station, index) => ({ station, index }))
    .filter(({ station, index }) => station.lat && station.lon && index >= state.currentPathIndex && index <= state.currentPathIndex + 4)
    .map((item) => ({ ...item, meters: distanceMeters(here, item.station) }))
    .sort((a, b) => a.meters - b.meters);
  if (!candidates.length) return;
  const nearest = candidates[0];
  const threshold = Math.min(350, Math.max(100, position.coords.accuracy * 1.5));
  const stationKey = normalizeName(nearest.station.name);
  if (nearest.meters <= threshold && nearest.index > state.currentPathIndex && stationKey !== state.lastGpsStation) {
    state.previousNode = state.route[state.currentPathIndex];
    state.currentPathIndex = nearest.index;
    state.lastGpsStation = stationKey;
    render();
    arrivalAnnouncement();
  } else if (nearest.meters > threshold * 1.8) {
    state.lastGpsStation = "";
  }
}

function formatDistance(meters) {
  if (meters < 1000) return `${Math.round(meters)} metros`;
  return `${(meters / 1000).toFixed(1)} kilómetros`;
}

function findNearestStation() {
  if (!navigator.geolocation) {
    announce("Este navegador no permite usar ubicación.");
    return;
  }
  elements.nearestStation.disabled = true;
  elements.nearestStation.textContent = "Buscando ubicación…";
  const resetButton = () => {
    elements.nearestStation.disabled = false;
    elements.nearestStation.textContent = "Encontrar estación cercana";
  };
  navigator.geolocation.getCurrentPosition(
    (position) => {
      const here = { lat: position.coords.latitude, lon: position.coords.longitude };
      const uniqueStations = new Map();
      Object.keys(metro).forEach((line) => stationObjects(line).forEach((station) => {
        if (!station.lat || !station.lon) return;
        const key = normalizeName(station.name);
        const existing = uniqueStations.get(key);
        if (existing) {
          if (!existing.lines.includes(line)) existing.lines.push(line);
        } else {
          uniqueStations.set(key, { ...station, lines: [line] });
        }
      }));
      const nearest = [...uniqueStations.values()]
        .map((station) => ({ station, meters: distanceMeters(here, station) }))
        .sort((a, b) => a.meters - b.meters)[0];
      if (!nearest) {
        announce("No fue posible consultar las coordenadas de las estaciones.");
        resetButton();
        return;
      }
      const lines = nearest.station.lines.map((line) => metro[line].name).join(" y ");
      announce(`La estación más cercana es ${nearest.station.name}, de ${lines}. Te encuentras aproximadamente a ${formatDistance(nearest.meters)}. La precisión reportada por tu dispositivo es de ${Math.round(position.coords.accuracy)} metros.`);
      resetButton();
    },
    () => {
      announce("No pude obtener tu ubicación. Revisa los permisos de ubicación del navegador.");
      resetButton();
    },
    { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
  );
}

function locateByGps() {
  if (!navigator.geolocation) {
    announce("Este navegador no permite usar ubicacion.");
    return;
  }

  if (!state.active) {
    announce("Primero elige e inicia una ruta.");
    return;
  }
  if (state.watchId !== null) {
    navigator.geolocation.clearWatch(state.watchId);
    state.watchId = null;
    elements.locateButton.textContent = "Activar ubicación automática";
    elements.locateButton.setAttribute("aria-pressed", "false");
    render();
    announce("Ubicación automática desactivada.");
    return;
  }
  state.watchId = navigator.geolocation.watchPosition(
    processGpsPosition,
    () => announce("No pude obtener tu ubicación. Revisa los permisos del navegador."),
    { enableHighAccuracy: true, timeout: 15000, maximumAge: 3000 }
  );
  elements.locateButton.textContent = "Desactivar ubicación automática";
  elements.locateButton.setAttribute("aria-pressed", "true");
  render();
  announce("Ubicación automática activada. Anunciaré cada estación al detectarla.");
}

async function loadStationCoordinates() {
  try {
    const response = await fetch("metro-stations.geojson");
    const data = await response.json();
    data.features.forEach((feature) => {
      const name = feature.properties.nombre;
      const [lon, lat] = feature.geometry.coordinates;
      state.stationCoordinates.set(normalizeName(name), { lat, lon });
    });
  } catch (_) {
    // La guía manual y el cálculo de rutas siguen disponibles sin el archivo geográfico.
  }
}

function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("service-worker.js").catch(() => {});
  }
}

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  elements.installButton.hidden = false;
});

elements.installButton.addEventListener("click", async () => {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  elements.installButton.hidden = true;
});

elements.originLineSelect.addEventListener("change", () => {
  state.originLine = elements.originLineSelect.value;
  state.originIndex = 0;
  populateStations();
  state.active = false;
  render();
});
elements.destinationLineSelect.addEventListener("change", () => {
  state.destinationLine = elements.destinationLineSelect.value;
  state.destinationIndex = metro[state.destinationLine].stations.length - 1;
  populateStations();
  state.active = false;
  render();
});

elements.routeForm.addEventListener("submit", startRoute);
elements.previousStation.addEventListener("click", () => moveStation(-1));
elements.nextStation.addEventListener("click", () => moveStation(1));
elements.repeatAnnouncement.addEventListener("click", () => announce(state.lastMessage || "No hay aviso anterior."));
elements.nearestStation.addEventListener("click", findNearestStation);
elements.locateButton.addEventListener("click", locateByGps);

async function initialize() {
  await loadStationCoordinates();
  populateLines();
  state.route = [nodeFromId(nodeId(state.originLine, state.originIndex))];
  render();
  registerServiceWorker();
}

initialize();
