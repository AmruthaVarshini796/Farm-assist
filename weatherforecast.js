// js/weather.js

function getWeather() {
  const location = document.getElementById("locationInput").value.trim();

  if (!location) {
    alert("Please enter a location");
    return;
  }

  // Simulated Data – Replace with actual API call later
  const fakeData = {
    city: location,
    temperature: (Math.random() * 10 + 25).toFixed(1),
    humidity: Math.floor(Math.random() * 40 + 40),
    windSpeed: (Math.random() * 3 + 1).toFixed(1),
    description: "Partly cloudy"
  };

  // Display results
  document.getElementById("weatherResult").style.display = "block";
  document.getElementById("cityName").textContent = fakeData.city;
  document.getElementById("temperature").textContent = fakeData.temperature;
  document.getElementById("humidity").textContent = fakeData.humidity;
  document.getElementById("windSpeed").textContent = fakeData.windSpeed;
  document.getElementById("description").textContent = fakeData.description;
}
