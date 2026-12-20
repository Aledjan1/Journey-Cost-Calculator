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
const destinationSuggestions = document.querySelector("#destination-suggestions");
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
}

const populateYears = (vehicles) => {
    const year = [];
    vehicles.forEach(element => {
        if (!year.includes(element.year)) {
           year.push(element.year);
        } 
    });

    year.forEach(element => {
        const option = document.createElement("option");
        option.value = element;
        option.textContent = element;
        vehicleYear.append(option);
    });
}

const populateMake = (vehicles, selectedYear) => {
    vehicleMake.innerHTML = '<option value="">Select make</option>';
    const makes = [];
    vehicles.forEach(element => {
        if (element.year === selectedYear && !makes.includes(element.make)) {
            makes.push(element.make);
        }
    });

    makes.forEach(element => {
        const option = document.createElement("option");
        option.value = element;
        option.textContent = element;
        vehicleMake.append(option);
    });
}

const populateModels = (vehicles, selectedYear, selectedMake) => {
    vehicleModel.innerHTML = '<option value="">Select model</option>';
    const models = [];
    vehicles.forEach(element => {
        if (element.year === selectedYear && element.make === selectedMake && !models.includes(element.model)) {
            models.push(element.model);
        }
    });

    models.forEach(element => {
        const option = document.createElement("option");
        option.value = element;
        option.textContent = element;
        vehicleModel.append(option);
    });
}

const populateEngine = (vehicles, selectedYear, selectedMake, selectedModel) => {
    vehicleEngine.innerHTML = '<option value="">Select engine</option>';
    const engines = [];
    vehicles.forEach(element => {
        if (element.year === selectedYear && element.make === selectedMake && element.model === selectedModel && !engines.includes(element.engine)) {
            engines.push(element.engine);
        }
    });

    engines.forEach(element => {
        const option = document.createElement("option");
        option.value = element;
        option.textContent = element;
        vehicleEngine.append(option);
    });
}

vehicleYear.addEventListener("change", function() {
    const year = Number(vehicleYear.value);
    populateMake(vehicles, year);
})

vehicleMake.addEventListener("change", function() {
    const year = Number(vehicleYear.value);
    const make = vehicleMake.value;
    const selectedYear = year;
    const selectedMake = make;
    populateModels(vehicles, selectedYear, selectedMake);
});

vehicleModel.addEventListener("change", function() {
    const year = Number(vehicleYear.value);
    const make = vehicleMake.value;
    const model = vehicleModel.value;
    populateEngine(vehicles, year, make, model);
})

populateYears(vehicles);

lightMode.addEventListener("click", function() {
    themeSwitcher(true);
});

darkMode.addEventListener("click", function() {
    themeSwitcher(false);
});