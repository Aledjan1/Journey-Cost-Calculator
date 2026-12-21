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

const themeSwitcher = (isLight) => {
  app.classList.toggle("light-mode", isLight);
  lightMode.classList.toggle("active", isLight);
  darkMode.classList.toggle("active", !isLight);
};

const populateYears = (vehicles) => {
  const year = [];
  vehicles.forEach((element) => {
    if (!year.includes(element.year)) {
      year.push(element.year);
    }
  });

  year.forEach((element) => {
    const option = document.createElement("option");
    option.value = element;
    option.textContent = element;
    vehicleYear.append(option);
  });
};

const populateMake = (vehicles, selectedYear) => {
  resetSelect(vehicleMake, "Select make");
  const makes = [];
  vehicles.forEach((element) => {
    if (element.year === selectedYear && !makes.includes(element.make)) {
      makes.push(element.make);
    }
  });

  makes.forEach((element) => {
    const option = document.createElement("option");
    option.value = element;
    option.textContent = element;
    vehicleMake.append(option);
  });
};

const populateModels = (vehicles, selectedYear, selectedMake) => {
  resetSelect(vehicleModel, "Select model");
  const models = [];
  vehicles.forEach((element) => {
    if (
      element.year === selectedYear &&
      element.make === selectedMake &&
      !models.includes(element.model)
    ) {
      models.push(element.model);
    }
  });

  models.forEach((element) => {
    const option = document.createElement("option");
    option.value = element;
    option.textContent = element;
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
  vehicles.forEach((element) => {
    if (
      element.year === selectedYear &&
      element.make === selectedMake &&
      element.model === selectedModel &&
      !engines.includes(element.engine)
    ) {
      engines.push(element.engine);
    }
  });

  engines.forEach((element) => {
    const option = document.createElement("option");
    option.value = element;
    option.textContent = element;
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
  vehicles.forEach((element) => {
    if (
      element.year === selectedYear &&
      element.make === selectedMake &&
      element.model === selectedModel &&
      element.engine === selectedEngine
    ) {
      fuelType.value = element.fuel;
      fuelEfficiency.value = element.mpg;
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
  const model = selectedModel.toLowerCase().replaceAll(" ", "-").replaceAll("+", "-plus");

  vehicleImage.src = `images/${make}-${model}.jpg`;
  vehicleImage.hidden = false;
  vehiclePlaceholder.hidden = true;
};

const resetVehicleImage = () => {
  vehicleImage.removeAttribute("src");
  vehicleImage.hidden = true;
  vehiclePlaceholder.hidden = false;
}

const removeError = (element) => {
  element.classList.remove("error");
}

const addError = (element, message) => {
  element.classList.add("error");
  
  const field = element.closest(".field");
  const error = document.createElement("p");

  error.classList.add("field-error");
  error.textContent = message;
  field.append(error);
}
const validateInputs = () => {
  errorMessage.textContent = "";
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
}

vehicleImage.addEventListener("error", () => {
  vehicleImage.hidden = true;
  vehiclePlaceholder.hidden = false;
})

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
    showVehicleImage(make, model)
  }
  
});

vehicleEngine.addEventListener("change", function () {
  const year = Number(vehicleYear.value);
  const make = vehicleMake.value;
  const model = vehicleModel.value;
  const engine = vehicleEngine.value;
  populateVehicleDetails(vehicles, year, make, model, engine);
});

calculateBtn.addEventListener("click", function() {
  if (validateInputs() === false) {
    return;
  };
});

populateYears(vehicles);

lightMode.addEventListener("click", function () {
  themeSwitcher(true);
});

darkMode.addEventListener("click", function () {
  themeSwitcher(false);
});
