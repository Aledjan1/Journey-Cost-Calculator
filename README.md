# FuelRoute – Journey Cost Calculator

FuelRoute is a web application that estimates the fuel cost
of a car journey based on vehicle fuel efficiency, fuel price
and driving distance.

The application helps users compare available routes
and plan their travel expenses.

## Features

- Vehicle database covering 2012–2025
- Dynamic vehicle selection
- Automatic fuel type and MPG detection
- Dynamic vehicle image display
- Location autocomplete
- UK postcode lookup
- Interactive map
- Alternative driving routes
- Fastest and lowest fuel cost route indicators
- One-way and round-trip calculations
- Estimated travel time and distance
- Fuel consumption calculation
- Total journey cost calculation
- Cost per person and cost per mile
- Form validation
- Reset functionality
- Light and dark mode
- Responsive design
- API error handling

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript
- Leaflet
- OpenStreetMap
- Photon API
- Postcodes.io API
- OSRM API

## JavaScript Concepts Practised

- Variables and data types
- Conditional statements
- Arrays and objects
- Functions and parameters
- Return values
- Arrow functions
- DOM manipulation
- Event listeners
- Array iteration
- Template literals
- Form validation
- Fetch API
- Async / Await
- JSON
- Error handling
- Debouncing
- Third-party API integration

## How to Run

1. Download or clone the repository.
2. Open the project in Visual Studio Code.
3. Open index.html using Live Server.

An internet connection is required to access
the map and external APIs.

## How to Use

1. Select the vehicle year, make, model and engine.
2. Enter and select the starting point and destination.
3. Choose a one-way or round trip.
4. Enter the fuel price per litre.
5. Enter the number of travellers.
6. Click Calculate trip cost.
7. Select an available route to compare its estimated cost.

## Calculation Logic

The application calculates journey costs using
UK imperial MPG.

- Fuel required = (Distance / MPG) × 4.54609
- Total cost = Fuel required × Fuel price
- Cost per person = Total cost / Travellers
- Cost per mile = Total cost / Distance

Round-trip calculations use twice the outbound
distance and estimated travel time.

## Limitations

- Fuel consumption and journey costs are estimates.
- Travel times do not include live traffic information.
- Round-trip calculations assume the same distance
  in both directions.
- UK postcode lookup provides postcode-level coordinates,
  not individual house addresses.
- Alternative routes depend on the routing API response.
- Parking fees and toll charges are not included.
- Public API services may have usage limits.

## Learning Objectives

This project was developed to strengthen practical
JavaScript skills, improve problem-solving abilities
and gain experience working with real-world APIs.

## Acknowledgements

- [Leaflet](https://leafletjs.com/)
- [OpenStreetMap](https://www.openstreetmap.org/copyright)
- [Photon](https://github.com/komoot/photon)
- [Postcodes.io](https://postcodes.io/)
- [OSRM](https://project-osrm.org/)

## Live Demo 

https://aledjan1.github.io/Journey-Cost-Calculator/

## Author

Oleh Omelchyshyn

Built as a practical JavaScript learning
and portfolio project.
