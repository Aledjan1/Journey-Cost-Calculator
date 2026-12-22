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
    addError(destinationInput, "please enter your destination");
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
  if (isValid === false) {
    return;
  }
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
  populateVehicleDetails(vehicles, year, make, model, engine);
});

formFields.forEach((inputField) => {
  inputField.addEventListener("input", function () {
    removeError(inputField);
  });
});

calculateBtn.addEventListener("click", function () {
  if (validateInputs() === false) {
    return;
  }
  const miles = 100;
  const mpg = Number(fuelEfficiency.value);
  const fuel = Number(fuelPrice.value);
  const people = Number(travellers.value);
  const tripRound = roundTrip.checked;

  const totalDistance = calculateTripDistance(miles, tripRound);
  const totalLitres = calculateFuelRequired(totalDistance, mpg);
  const totalCostTrip = calculateCostTotal(totalLitres, fuel);
  const perPerson = calculateCostPerPerson(totalCostTrip, people);
  const perMile = calculateCostPerMile(totalCostTrip, totalDistance);

  distanceWay.textContent = `${totalDistance} mi`;
  totalCost.textContent = formatCurrency(totalCostTrip);
  fuelRequired.textContent = `${totalLitres.toFixed(2)} L`;
  costPerPerson.textContent = formatCurrency(perPerson);
  costPerMile.textContent = formatCurrency(perMile);
  
  const returnTrip = miles * 2;
  const amountLitres = calculateFuelRequired(returnTrip, mpg);
  const costTrip = calculateCostTotal(amountLitres, fuel);
  returnCost.textContent = formatCurrency(costTrip);
});

populateYears(vehicles);

lightMode.addEventListener("click", function () {
  themeSwitcher(true);
});

darkMode.addEventListener("click", function () {
  themeSwitcher(false);
});

