const apiKey = "208d18bf4e8871f2463c2bde727782d4";

// Entry point from input
async function getWeather() {
  const location = document.getElementById("locationInput").value.trim();
  if (!location) {
    alert("Please enter a location");
    return;
  }
  const coords = await getCoordinates(location);
  if (coords) {
    fetchWeatherData(coords.lat, coords.lon);
  } else {
    alert("Location not found. Please enter a valid place name.");
  }
}

// Entry point using GPS
async function getWeatherByLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(async (position) => {
      fetchWeatherData(position.coords.latitude, position.coords.longitude);
    });
  } else {
    alert("Geolocation is not supported by this browser.");
  }
}

// Get latitude and longitude using geocoding (for small villages too)
async function getCoordinates(place) {
  try {
    const geoUrl = `https://api.openweathermap.org/geo/1.0/direct?q=${place}&limit=1&appid=${apiKey}`;
    const res = await fetch(geoUrl);
    const data = await res.json();
    if (data.length > 0) {
      return { lat: data[0].lat, lon: data[0].lon };
    }
    return null;
  } catch (err) {
    console.error(err);
    return null;
  }
}

// Fetch both current and forecast data
async function fetchWeatherData(lat, lon) {
  try {
    const baseUrl = "https://api.openweathermap.org/data/2.5/";
    const currentUrl = `${baseUrl}weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
    const forecastUrl = `${baseUrl}forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

    const [currentRes, forecastRes] = await Promise.all([
      fetch(currentUrl),
      fetch(forecastUrl),
    ]);

    if (!currentRes.ok || !forecastRes.ok) throw new Error("Weather data not found");

    const current = await currentRes.json();
    const forecast = await forecastRes.json();

    displayCurrentWeather(current);
    displayForecast(forecast);
  } catch (error) {
    alert("Error: " + error.message);
  }
}

// Display current weather
function displayCurrentWeather(data) {
  document.getElementById("weatherResult").style.display = "block";
  document.getElementById("cityName").textContent = data.name;
  document.getElementById("temperature").textContent = data.main.temp;
  document.getElementById("humidity").textContent = data.main.humidity;
  document.getElementById("windSpeed").textContent = data.wind.speed;
  document.getElementById("description").textContent = data.weather[0].description;

  const iconCode = data.weather[0].icon;
  document.getElementById("weatherIcon").src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
}

// Display 5-day forecast at noon each day
function displayForecast(data) {
  document.getElementById("forecast").style.display = "block";
  const forecastList = document.getElementById("forecastList");
  forecastList.innerHTML = "";

  const filtered = data.list.filter(item => item.dt_txt.includes("12:00:00"));

  filtered.forEach(day => {
    const date = new Date(day.dt_txt).toLocaleDateString();
    const temp = day.main.temp;
    const icon = day.weather[0].icon;
    const desc = day.weather[0].description;

    forecastList.innerHTML += `
      <div style="margin-bottom:10px;">
        <strong>${date}</strong>: 
        <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="" style="width:40px;"> 
        ${desc}, ${temp}°C
      </div>
    `;
  });
}
