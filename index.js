const app = document.querySelector(".app");
const lightMode = document.querySelector("#light-mode");
const darkMode = document.querySelector("#dark-mode");
const vehicleImage = document.querySelector("#vehicle-image");
const vehiclePlaceholder = document.querySelector("#vehicle-placeholder");
const vehicleYear = document.querySelector("#vehicle-year");
const vehicleMake = document.querySelector("#vehicle-make");
const vehicleModel = document.querySelector("#vehicle-model");
const vehicleEngine = document.querySelector("#vehicle-engine");
const fuelType = document.querySelector("#fuel-type");
const fuelEfficiency = document.querySelector("#fuel-efficiency");
const startPoint = document.querySelector("#start-point");
const startSuggestions = document.querySelector("#start-suggestions");
const destinationInput = document.querySelector("#destination");
const destinationSuggestions = document.querySelector(
  "#destination-suggestions",
);
const oneWay = document.querySelector("#one-way");
const roundTrip = document.querySelector("#round-trip");
const fuelPrice = document.querySelector("#fuel-price");
const travellers = document.querySelector("#travellers");
const errorMessage = document.querySelector("#error-message");
const calculateBtn = document.querySelector("#calculate-btn");
const map = document.querySelector("#map");
const mapPlaceholder = document.querySelector("#map-placeholder");
const distanceWay = document.querySelector("#distance");
const travelTime = document.querySelector("#travel-time");
const totalCost = document.querySelector("#total-cost");
const resetBtn = document.querySelector("#reset-btn");
const fuelRequired = document.querySelector("#fuel-required");
const costPerPerson = document.querySelector("#cost-per-person");
const costPerMile = document.querySelector("#cost-per-mile");
const returnCost = document.querySelector("#return-cost");

const formFields = [
  vehicleYear,
  vehicleMake,
  vehicleModel,
  vehicleEngine,
  fuelType,
  fuelEfficiency,
  startPoint,
  destinationInput,
  fuelPrice,
  travellers,
];

// Route and search state
let startCoordinates = null;
let destinationCoordinates = null;
let routeController = null;
let lastRouteRequest = 0;
let leafletMap = null;
let routeLayer = null;
const searchStates = new Map();

const themeSwitcher = (isLight) => {
  app.classList.toggle("light-mode", isLight);
  lightMode.classList.toggle("active", isLight);
  darkMode.classList.toggle("active", !isLight);
};

const populateYears = (vehicles) => {
  const years = [];
  vehicles.forEach((vehicle) => {
    if (!years.includes(vehicle.year)) {
      years.push(vehicle.year);
    }
  });

  years.forEach((year) => {
    const option = document.createElement("option");
    option.value = year;
    option.textContent = year;
    vehicleYear.append(option);
  });
};

const populateMake = (vehicles, selectedYear) => {
  resetSelect(vehicleMake, "Select make");
  const makes = [];
  vehicles.forEach((vehicle) => {
    if (vehicle.year === selectedYear && !makes.includes(vehicle.make)) {
      makes.push(vehicle.make);
    }
  });

  makes.forEach((make) => {
    const option = document.createElement("option");
    option.value = make;
    option.textContent = make;
    vehicleMake.append(option);
  });
};

const populateModels = (vehicles, selectedYear, selectedMake) => {
  resetSelect(vehicleModel, "Select model");
  const models = [];
  vehicles.forEach((vehicle) => {
    if (
      vehicle.year === selectedYear &&
      vehicle.make === selectedMake &&
      !models.includes(vehicle.model)
    ) {
      models.push(vehicle.model);
    }
  });

  models.forEach((model) => {
    const option = document.createElement("option");
    option.value = model;
    option.textContent = model;
    vehicleModel.append(option);
  });
};

const populateEngine = (
  vehicles,
  selectedYear,
  selectedMake,
  selectedModel,
) => {
  resetSelect(vehicleEngine, "Select engine");
  const engines = [];
  vehicles.forEach((vehicle) => {
    if (
      vehicle.year === selectedYear &&
      vehicle.make === selectedMake &&
      vehicle.model === selectedModel &&
      !engines.includes(vehicle.engine)
    ) {
      engines.push(vehicle.engine);
    }
  });

  engines.forEach((engine) => {
    const option = document.createElement("option");
    option.value = engine;
    option.textContent = engine;
    vehicleEngine.append(option);
  });
};

const populateVehicleDetails = (
  vehicles,
  selectedYear,
  selectedMake,
  selectedModel,
  selectedEngine,
) => {
  vehicles.forEach((vehicle) => {
    if (
      vehicle.year === selectedYear &&
      vehicle.make === selectedMake &&
      vehicle.model === selectedModel &&
      vehicle.engine === selectedEngine
    ) {
      fuelType.value = vehicle.fuel;
      fuelEfficiency.value = vehicle.mpg;

      removeError(fuelType);
      removeError(fuelEfficiency);
    }
  });
};

const resetFuelDetails = () => {
  fuelType.value = "";
  fuelEfficiency.value = "";
};

const resetSelect = (selectElement, placeholder) => {
  selectElement.innerHTML = `<option value="">${placeholder}</option>`;
};

const showVehicleImage = (selectedMake, selectedModel) => {
  const make = selectedMake.toLowerCase().replaceAll(" ", "-");
  const model = selectedModel
    .toLowerCase()
    .replaceAll(" ", "-")
    .replaceAll("+", "-plus");

  vehicleImage.src = `images/${make}-${model}.jpg`;
  vehicleImage.hidden = false;
  vehiclePlaceholder.hidden = true;
};

const resetVehicleImage = () => {
  vehicleImage.removeAttribute("src");
  vehicleImage.hidden = true;
  vehiclePlaceholder.hidden = false;
};

const removeError = (inputField) => {
  inputField.classList.remove("error");

  const fieldContainer = inputField.closest(".field");
  const error = fieldContainer.querySelector(".field-error");
  if (error) {
    error.remove();
  }
};

const addError = (inputField, message) => {
  inputField.classList.add("error");

  const fieldConteiner = inputField.closest(".field");
  const error = document.createElement("p");

  error.classList.add("field-error");
  error.textContent = message;
  fieldConteiner.append(error);
};

const validateInputs = () => {
  errorMessage.textContent = "";

  formFields.forEach((inputField) => {
    removeError(inputField);
  });

  let isValid = true;

  const mpg = Number(fuelEfficiency.value);
  const start = startPoint.value.trim();
  const destination = destinationInput.value.trim();
  const price = Number(fuelPrice.value);
  const traveller = Number(travellers.value);

  if (vehicleYear.value === "") {
    addError(vehicleYear, "Select a year");
    isValid = false;
  }
  if (vehicleMake.value === "") {
    addError(vehicleMake, "Select a make");
    isValid = false;
  }
  if (vehicleModel.value === "") {
    addError(vehicleModel, "Select a model");
    isValid = false;
  }
  if (vehicleEngine.value === "") {
    addError(vehicleEngine, "Select an engine");
    isValid = false;
  }
  if (fuelType.value === "") {
    addError(fuelType, "Select fuel type");
    isValid = false;
  }
  if (mpg <= 0 || !Number.isFinite(mpg)) {
    addError(fuelEfficiency, "Select MPG");
    isValid = false;
  }
  if (start === "") {
    addError(startPoint, "Please enter your starting point");
    isValid = false;
  }
  if (destination === "") {
    addError(destinationInput, "Please enter your destination");
    isValid = false;
  }
  if (start !== "" && startCoordinates === null) {
    addError(startPoint, "Select a starting point from the list");
    isValid = false;
  }
  if (destination !== "" && destinationCoordinates === null) {
    addError(destinationInput, "Select a destination from the list");
    isValid = false;
  }
  if (price <= 0 || !Number.isFinite(price)) {
    addError(fuelPrice, "Please enter a fuel price");
    isValid = false;
  }
  if (traveller <= 0 || !Number.isInteger(traveller)) {
    addError(travellers, "Please enter travellers");
    isValid = false;
  }

  return isValid;
};

const calculateTripDistance = (distance, isRoundTrip) => {
  if (isRoundTrip === true) {
    return distance * 2;
  } else {
    return distance;
  }
};

const calculateFuelRequired = (distance, mpg) => {
  const gallons = distance / mpg;
  const litres = gallons * 4.54609;
  return litres;
};

const calculateCostTotal = (litres, pricePerLitre) => litres * pricePerLitre;

const calculateCostPerPerson = (totalCost, travellers) =>
  totalCost / travellers;

const calculateCostPerMile = (totalCost, distance) => totalCost / distance;

const formatCurrency = (amount) => {
  return amount.toLocaleString("en-GB", {
    style: "currency",
    currency: "GBP",
  });
};

// LOCATION SEARCH
const hideSuggestions = (container) => {
  container.textContent = "";
  container.hidden = true;
};

const cancelSearch = (inputField) => {
  const state = searchStates.get(inputField);
  if (state) {
    clearTimeout(state.timer);
    state.controller.abort();
    searchStates.delete(inputField);
  }
};

const getLocationData = async (query, signal) => {
  const postcode = query.toUpperCase().replace(/\s/g, "");
  const isPostcode = /^(GIR0AA|[A-Z]{1,2}\d[A-Z\d]?\d[A-Z]{2})$/.test(postcode);

  if (isPostcode) {
    const response = await fetch(
      "https://api.postcodes.io/postcodes/" + postcode,
      { signal },
    );
    if (response.status === 404) return { features: [] };
    if (!response.ok) throw new Error("Postcode search failed");
    const { result } = await response.json();
    return {
      features: [
        {
          properties: {
            name: result.postcode,
            city: result.admin_district,
            country: result.country,
          },
          geometry: { coordinates: [result.longitude, result.latitude] },
        },
      ],
    };
  }

  const url =
    "https://photon.komoot.io/api?q=" + encodeURIComponent(query) + "&limit=6";
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error("Location search failed");
  return await response.json();
};

const searchLocation = async (
  query,
  inputField,
  suggestionsContainer,
  signal,
) => {
  hideSuggestions(suggestionsContainer);
  if (query.length < 3) return;

  try {
    const data = await getLocationData(query, signal);
    if (signal.aborted || inputField.value.trim() !== query) return;

    data.features.forEach((location) => {
      const coordinates = location.geometry?.coordinates;
      if (
        !Array.isArray(coordinates) ||
        coordinates.length !== 2 ||
        !coordinates.every(Number.isFinite)
      )
        return;

      const { name, street, housenumber, city, state, country, postcode } =
        location.properties;
      const address = [housenumber, street].filter(Boolean).join(" ");
      const label = [
        ...new Set(
          [name, address, city, state, postcode, country].filter(Boolean),
        ),
      ].join(", ");
      if (!label) return;

      const suggestion = document.createElement("button");
      suggestion.type = "button";
      suggestion.classList.add("suggestion-item");
      suggestion.textContent = label;

      suggestion.addEventListener("click", function () {
        inputField.value = label;
        if (inputField === startPoint) {
          startCoordinates = coordinates;
        } else {
          destinationCoordinates = coordinates;
        }

        hideSuggestions(suggestionsContainer);
        cancelSearch(inputField);
        removeError(inputField);
        clearRouteResults();
      });
      suggestionsContainer.append(suggestion);
    });

    if (suggestionsContainer.children.length === 0) {
      suggestionsContainer.textContent = "No matching places found.";
    }
    suggestionsContainer.hidden = false;
  } catch (error) {
    if (signal.aborted) return;
    suggestionsContainer.textContent = "Search unavailable. Please try again.";
    suggestionsContainer.hidden = false;
    console.error(error);
  }
};

const setupLocationSearch = (inputField, suggestionsContainer) => {
  inputField.addEventListener("input", function () {
    cancelSearch(inputField);
    hideSuggestions(suggestionsContainer);
    if (inputField === startPoint) {
      startCoordinates = null;
    } else {
      destinationCoordinates = null;
    }
    clearRouteResults();

    const query = inputField.value.trim();
    if (query.length < 3) return;

    const controller = new AbortController();
    const timer = setTimeout(() => {
      searchLocation(
        query,
        inputField,
        suggestionsContainer,
        controller.signal,
      );
    }, 800);
    searchStates.set(inputField, { controller, timer });
  });
};

// INTERACTIVE MAP
const initialiseMap = () => {
  if (leafletMap) return;
  if (typeof L === "undefined") {
    throw new Error("Map unavailable. Check the Leaflet script.");
  }

  mapPlaceholder.hidden = true;
  const mapCanvas = document.createElement("div");
  mapCanvas.id = "leaflet-map";
  map.append(mapCanvas);

  leafletMap = L.map(mapCanvas, { zoomControl: false }).setView([54, -2], 6);
  L.control.zoom({ position: "topright" }).addTo(leafletMap);

  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  }).addTo(leafletMap);

  leafletMap.attributionControl.addAttribution(
    'Routing: <a href="https://project-osrm.org/">OSRM</a>',
  );
  routeLayer = L.layerGroup().addTo(leafletMap);
};

const drawRoutes = (
  routes,
  start,
  destination,
  mpg,
  fuel,
  people,
  tripRound,
) => {
  initialiseMap();
  routeLayer.clearLayers();

  // Every route is drawn once. Clicking a route selects it without another API call.
  const lines = routes.map((route) =>
    L.geoJSON(route.geometry, {
      style: { color: "#8493a5", weight: 7, opacity: 0.85 },
      pane: "overlayPane",
    }).addTo(routeLayer),
  );

  L.circleMarker([start[1], start[0]], {
    radius: 8,
    color: "#fff",
    fillColor: "#198754",
    fillOpacity: 1,
    weight: 3,
    pane: "markerPane",
  })
    .bindTooltip("Starting point")
    .addTo(routeLayer);

  L.circleMarker([destination[1], destination[0]], {
    radius: 8,
    color: "#fff",
    fillColor: "#d94848",
    fillOpacity: 1,
    weight: 3,
    pane: "markerPane",
  })
    .bindTooltip("Destination")
    .addTo(routeLayer);

  // Create the route selector below the map, inside the existing map panel.
  document.querySelector("#route-options")?.remove();
  const options = document.createElement("div");
  options.id = "route-options";
  options.className = "route-options";
  const title = document.createElement("h3");
  title.textContent = routes.length > 1 ? "Choose a route" : "Available route";
  options.append(title);

  const cheapestDistance = Math.min(...routes.map((route) => route.distance));
  const buttons = routes.map((route, index) => {
    const distance = calculateTripDistance(
      route.distance / 1609.344,
      tripRound,
    );
    const duration = tripRound ? route.duration * 2 : route.duration;
    const cost = calculateCostTotal(calculateFuelRequired(distance, mpg), fuel);
    const tags = [];
    if (index === 0) tags.push("Fastest");
    if (route.distance === cheapestDistance) tags.push("Lowest fuel cost");

    const button = document.createElement("button");
    button.type = "button";
    button.className = "route-option";
    button.setAttribute("aria-pressed", "false");

    const details = document.createElement("span");
    details.className = "route-option-details";
    const heading = document.createElement("strong");
    heading.textContent =
      "Route " + (index + 1) + (tags.length ? " · " + tags.join(" / ") : "");
    const description = document.createElement("small");
    description.textContent =
      formatTravelTime(duration) + " · " + distance.toFixed(1) + " mi";
    details.append(heading, description);
    const price = document.createElement("strong");
    price.className = "route-option-price";
    price.textContent = formatCurrency(cost);
    button.append(details, price);
    options.append(button);
    return button;
  });
  map.closest(".map-panel").append(options);

  const selectRoute = (selectedIndex) => {
    lines.forEach((line, index) => {
      line.setStyle(
        index === selectedIndex
          ? { color: "#1874d2", weight: 7, opacity: 1 }
          : { color: "#8493a5", weight: 6, opacity: 0.85 },
      );
    });
    lines[selectedIndex].bringToFront();
    buttons.forEach((button, index) => {
      button.classList.toggle("active", index === selectedIndex);
      button.setAttribute("aria-pressed", String(index === selectedIndex));
    });
    displayTripResults(routes[selectedIndex], mpg, fuel, people, tripRound);
  };

  buttons.forEach((button, index) => {
    button.addEventListener("click", () => selectRoute(index));
    lines[index].on("click", () => selectRoute(index));
  });

  selectRoute(0);
  leafletMap.invalidateSize();
  const bounds = L.latLngBounds([]);
  lines.forEach((line) => bounds.extend(line.getBounds()));
  leafletMap.fitBounds(bounds, {
    paddingTopLeft: [30, 110],
    paddingBottomRight: [30, 30],
    maxZoom: 15,
  });
};

const clearRouteResults = () => {
  document.querySelector("#route-options")?.remove();
  if (routeController) {
    routeController.abort();
    routeController = null;
  }

  calculateBtn.disabled = false;
  errorMessage.textContent = "";

  if (leafletMap) {
    leafletMap.remove();
    document.querySelector("#leaflet-map")?.remove();
    leafletMap = null;
    routeLayer = null;
  }
  mapPlaceholder.hidden = false;

  distanceWay.textContent = "— mi";
  travelTime.textContent = "— min";
  totalCost.textContent = formatCurrency(0);
  fuelRequired.textContent = "0.00 L";
  costPerPerson.textContent = formatCurrency(0);
  costPerMile.textContent = formatCurrency(0);
  returnCost.textContent = formatCurrency(0);
};

// ROUTE API
const getRoutes = async (start, destination, signal) => {
  const coordinates = `${start.join(",")};${destination.join(",")}`;
  const url = `https://router.project-osrm.org/route/v1/driving/${coordinates}?overview=full&geometries=geojson&steps=false&alternatives=2`;

  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error("Routing service unavailable");

  const data = await response.json();
  if (data.code !== "Ok" || !data.routes?.length) {
    throw new Error("No driving route found between these locations");
  }
  const routes = data.routes
    .filter(
      (route) =>
        Number.isFinite(route.distance) &&
        route.distance > 0 &&
        Number.isFinite(route.duration) &&
        route.duration >= 0 &&
        route.geometry?.type === "LineString" &&
        route.geometry.coordinates?.length >= 2,
    )
    .sort((first, second) => first.duration - second.duration)
    .slice(0, 3);

  if (!routes.length) throw new Error("Choose two different locations");
  return routes;
};

const formatTravelTime = (seconds) => {
  const minutes = Math.round(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (hours === 0) return `${minutes} min`;
  return `${hours} h ${remainingMinutes} min`;
};

const displayTripResults = (route, mpg, fuel, people, tripRound) => {
  const miles = route.distance / 1609.344;
  const totalDistance = calculateTripDistance(miles, tripRound);
  const totalLitres = calculateFuelRequired(totalDistance, mpg);
  const totalCostTrip = calculateCostTotal(totalLitres, fuel);
  const perPerson = calculateCostPerPerson(totalCostTrip, people);
  const perMile = calculateCostPerMile(totalCostTrip, totalDistance);

  distanceWay.textContent = `${totalDistance.toFixed(1)} mi`;
  travelTime.textContent = formatTravelTime(
    tripRound ? route.duration * 2 : route.duration,
  );
  totalCost.textContent = formatCurrency(totalCostTrip);
  fuelRequired.textContent = `${totalLitres.toFixed(2)} L`;
  costPerPerson.textContent = formatCurrency(perPerson);
  costPerMile.textContent = formatCurrency(perMile);
  // The return journey is an estimate using twice the outbound distance.
  const returnLitres = calculateFuelRequired(miles * 2, mpg);
  returnCost.textContent = formatCurrency(
    calculateCostTotal(returnLitres, fuel),
  );
};

vehicleImage.addEventListener("error", () => {
  vehicleImage.hidden = true;
  vehiclePlaceholder.hidden = false;
});

vehicleYear.addEventListener("change", function () {
  const year = Number(vehicleYear.value);
  populateMake(vehicles, year);
  resetSelect(vehicleModel, "Select model");
  resetSelect(vehicleEngine, "Select engine");
  resetFuelDetails();
  resetVehicleImage();
});

vehicleMake.addEventListener("change", function () {
  const year = Number(vehicleYear.value);
  const make = vehicleMake.value;
  const selectedYear = year;
  const selectedMake = make;
  populateModels(vehicles, selectedYear, selectedMake);
  resetSelect(vehicleEngine, "Select engine");
  resetFuelDetails();
  resetVehicleImage();
});

vehicleModel.addEventListener("change", function () {
  const year = Number(vehicleYear.value);
  const make = vehicleMake.value;
  const model = vehicleModel.value;
  populateEngine(vehicles, year, make, model);
  resetFuelDetails();
  if (model === "") {
    resetVehicleImage();
  } else {
    showVehicleImage(make, model);
  }
});

vehicleEngine.addEventListener("change", function () {
  const year = Number(vehicleYear.value);
  const make = vehicleMake.value;
  const model = vehicleModel.value;
  const engine = vehicleEngine.value;
  resetFuelDetails();
  populateVehicleDetails(vehicles, year, make, model, engine);
});

formFields.forEach((inputField) => {
  inputField.addEventListener("input", function () {
    removeError(inputField);
  });
});

// Location search, map and routing handlers are registered below.
populateYears(vehicles);

lightMode.addEventListener("click", function () {
  themeSwitcher(true);
});

darkMode.addEventListener("click", function () {
  themeSwitcher(false);
});

setupLocationSearch(startPoint, startSuggestions);
setupLocationSearch(destinationInput, destinationSuggestions);

document.addEventListener("click", function (event) {
  if (!startPoint.closest(".field").contains(event.target)) {
    cancelSearch(startPoint);
    hideSuggestions(startSuggestions);
  }
  if (!destinationInput.closest(".field").contains(event.target)) {
    cancelSearch(destinationInput);
    hideSuggestions(destinationSuggestions);
  }
});

[startPoint, destinationInput].forEach((inputField) => {
  inputField.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      cancelSearch(inputField);
      hideSuggestions(
        inputField === startPoint ? startSuggestions : destinationSuggestions,
      );
    }
  });
});

// Do not display outdated results after the form changes.
formFields
  .filter((field) => field !== startPoint && field !== destinationInput)
  .forEach((field) => field.addEventListener("input", clearRouteResults));
[oneWay, roundTrip].forEach((radio) => {
  radio.addEventListener("change", clearRouteResults);
});

calculateBtn.addEventListener("click", async function () {
  clearRouteResults();
  if (!validateInputs()) return;
  if (Date.now() - lastRouteRequest < 1000) {
    errorMessage.textContent = "Please wait a moment before calculating again.";
    return;
  }

  const start = [...startCoordinates];
  const destination = [...destinationCoordinates];
  const mpg = Number(fuelEfficiency.value);
  const fuel = Number(fuelPrice.value);
  const people = Number(travellers.value);
  const tripRound = roundTrip.checked;

  const controller = new AbortController();
  routeController = controller;
  calculateBtn.disabled = true;
  errorMessage.textContent = "Calculating route…";

  try {
    lastRouteRequest = Date.now();
    const routes = await getRoutes(start, destination, controller.signal);
    if (controller.signal.aborted) return;

    drawRoutes(routes, start, destination, mpg, fuel, people, tripRound);
    errorMessage.textContent = "";
  } catch (error) {
    if (!controller.signal.aborted) {
      errorMessage.textContent =
        error.message || "Unable to calculate route. Try again.";
      console.error(error);
    }
  } finally {
    if (routeController === controller) {
      routeController = null;
      calculateBtn.disabled = false;
    }
  }
});

resetBtn.addEventListener("click", function () {
  cancelSearch(startPoint);
  cancelSearch(destinationInput);
  hideSuggestions(startSuggestions);
  hideSuggestions(destinationSuggestions);
  startCoordinates = null;
  destinationCoordinates = null;

  vehicleYear.value = "";
  resetSelect(vehicleMake, "Select make");
  resetSelect(vehicleModel, "Select model");
  resetSelect(vehicleEngine, "Select engine");
  resetVehicleImage();
  resetFuelDetails();

  startPoint.value = "";
  destinationInput.value = "";
  fuelPrice.value = "";
  travellers.value = "1";
  oneWay.checked = true;
  formFields.forEach((inputField) => removeError(inputField));
  clearRouteResults();
});
