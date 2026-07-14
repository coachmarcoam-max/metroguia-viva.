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
  line: "7",
  originIndex: 11,
  destinationIndex: 0,
  currentIndex: 11,
  route: [],
  previousIndex: null,
  active: false,
  lastMessage: ""
};

const elements = {
  lineSelect: document.querySelector("#lineSelect"),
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
  locateButton: document.querySelector("#locateButton"),
  installButton: document.querySelector("#installButton")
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

function stationObjects(lineId) {
  return metro[lineId].stations.map((station, index) => {
    if (Array.isArray(station)) {
      return {
        name: station[0],
        symbol: station[1] || symbolForStation(station[0]),
        lat: station[2] || null,
        lon: station[3] || null,
        index
      };
    }

    return {
      name: station,
      symbol: symbolForStation(station),
      lat: null,
      lon: null,
      index
    };
  });
}

function populateLines() {
  elements.lineSelect.replaceChildren(
    ...Object.entries(metro).map(([id, line]) => new Option(line.name, id))
  );
  elements.lineSelect.value = state.line;
  populateStations();
}

function populateStations() {
  const stations = stationObjects(state.line);
  elements.originSelect.replaceChildren(...stations.map((station) => new Option(station.name, station.index)));
  elements.destinationSelect.replaceChildren(...stations.map((station) => new Option(station.name, station.index)));
  elements.originSelect.value = String(state.originIndex);
  elements.destinationSelect.value = String(state.destinationIndex);
}

function getRoute(lineId, originIndex, destinationIndex) {
  const stations = stationObjects(lineId);
  const step = originIndex <= destinationIndex ? 1 : -1;
  const route = [];
  for (let index = originIndex; step > 0 ? index <= destinationIndex : index >= destinationIndex; index += step) {
    route.push(stations[index]);
  }
  return route;
}

function terminalForRoute(lineId, originIndex, destinationIndex) {
  const line = metro[lineId];
  return originIndex <= destinationIndex ? line.terminals[1] : line.terminals[0];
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
  const line = metro[state.line];
  document.documentElement.style.setProperty("--station-color", line.color);
  document.documentElement.style.setProperty("--progress", String(progress));
  document.documentElement.style.setProperty("--previous-opacity", previousStation ? "0.32" : "0");
  elements.currentLogo.dataset.symbol = station ? station.symbol : "MG";
  elements.previousLogo.dataset.symbol = previousStation ? previousStation.symbol : "";
}

function render() {
  const stations = stationObjects(state.line);
  const currentStation = stations[state.currentIndex];
  const previousStation = state.previousIndex === null ? null : stations[state.previousIndex];
  const destination = stations[state.destinationIndex];
  const direction = terminalForRoute(state.line, state.originIndex, state.destinationIndex);
  const routePosition = state.route.findIndex((station) => station.index === state.currentIndex);
  const nextStation = state.route[routePosition + 1];
  const isOneBefore = nextStation && nextStation.index === state.destinationIndex;

  elements.currentTitle.textContent = currentStation.name;
  elements.directionText.textContent = state.active
    ? `Viajas en ${metro[state.line].name}, direccion ${direction}. ${nextStation ? `Siguiente estacion: ${nextStation.name}.` : "Has llegado a tu destino."}`
    : "Elige origen y destino para activar los avisos.";
  elements.routeSummary.textContent = state.active
    ? `Ruta activa de ${state.route[0].name} a ${destination.name}. Direccion ${direction}.`
    : "Sin ruta activa.";

  elements.stationList.replaceChildren(
    ...state.route.map((station) => {
      const item = document.createElement("li");
      item.textContent = station.name;
      if (station.index === state.currentIndex) item.className = "active";
      if (routePosition > -1 && state.route.findIndex((candidate) => candidate.index === station.index) < routePosition) {
        item.className = "done";
      }
      return item;
    })
  );

  updateLogo(currentStation, previousStation, isOneBefore ? 0.85 : 0.25);
}

function startRoute(event) {
  event.preventDefault();
  state.line = elements.lineSelect.value;
  state.originIndex = Number(elements.originSelect.value);
  state.destinationIndex = Number(elements.destinationSelect.value);
  state.currentIndex = state.originIndex;
  state.previousIndex = null;
  state.route = getRoute(state.line, state.originIndex, state.destinationIndex);
  state.active = true;
  render();

  const direction = terminalForRoute(state.line, state.originIndex, state.destinationIndex);
  const station = stationObjects(state.line)[state.currentIndex];
  announce(`Guia iniciada. Estas en ${station.name}, ${metro[state.line].name}, con direccion a ${direction}.`);
}

function moveStation(offset) {
  if (!state.active || state.route.length === 0) {
    announce("Primero programa tu viaje.");
    return;
  }

  const routePosition = state.route.findIndex((station) => station.index === state.currentIndex);
  const nextPosition = Math.max(0, Math.min(state.route.length - 1, routePosition + offset));
  if (nextPosition === routePosition) {
    announce(offset > 0 ? "Ya estas en el destino programado." : "Ya estas en la estacion de origen.");
    return;
  }

  state.previousIndex = state.currentIndex;
  state.currentIndex = state.route[nextPosition].index;
  render();
  arrivalAnnouncement();
}

function arrivalAnnouncement() {
  const routePosition = state.route.findIndex((station) => station.index === state.currentIndex);
  const current = state.route[routePosition];
  const next = state.route[routePosition + 1];
  const destination = state.route[state.route.length - 1];

  if (current.index === destination.index) {
    announce(`Has llegado a ${current.name}. Baja aqui.`);
    return;
  }

  if (next && next.index === destination.index) {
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

function locateByGps() {
  if (!navigator.geolocation) {
    announce("Este navegador no permite usar ubicacion.");
    return;
  }

  const stationsWithCoords = stationObjects(state.line).filter((station) => station.lat && station.lon);
  if (stationsWithCoords.length === 0) {
    announce("La deteccion por GPS todavia no esta calibrada para esta linea. Puedes probar el trayecto con el boton Llegue a otra estacion.");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (position) => {
      const here = {
        lat: position.coords.latitude,
        lon: position.coords.longitude
      };
      const nearest = stationsWithCoords
        .map((station) => ({ station, meters: distanceMeters(here, station) }))
        .sort((a, b) => a.meters - b.meters)[0];

      state.previousIndex = state.currentIndex;
      state.currentIndex = nearest.station.index;
      render();
      announce(`Ubicacion aproximada: ${nearest.station.name}. Precision estimada del GPS: ${Math.round(position.coords.accuracy)} metros.`);
    },
    () => announce("No pude obtener tu ubicacion. Revisa permisos de ubicacion del navegador."),
    { enableHighAccuracy: true, timeout: 9000, maximumAge: 10000 }
  );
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

elements.lineSelect.addEventListener("change", () => {
  state.line = elements.lineSelect.value;
  state.originIndex = 0;
  state.destinationIndex = metro[state.line].stations.length - 1;
  populateStations();
  state.route = [];
  state.currentIndex = state.originIndex;
  state.active = false;
  render();
});

elements.routeForm.addEventListener("submit", startRoute);
elements.previousStation.addEventListener("click", () => moveStation(-1));
elements.nextStation.addEventListener("click", () => moveStation(1));
elements.repeatAnnouncement.addEventListener("click", () => announce(state.lastMessage || "No hay aviso anterior."));
elements.locateButton.addEventListener("click", locateByGps);

populateLines();
state.route = getRoute(state.line, state.originIndex, state.destinationIndex);
render();
registerServiceWorker();
