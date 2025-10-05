const apiKey = "1dd84272e5682fe3fe259baf77d6f345"; // 🔑 Replace with your OpenWeatherMap API key
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

// Elements to display weather
const cityName = document.getElementById("cityName");
const date = document.getElementById("date");
const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");

// --- Function to fetch weather by city name ---
async function getWeather(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  const response = await fetch(url);
  const data = await response.json();

  if (data.cod === 200) {
    displayWeather(data);
    console.log(data);
  } else {
    alert("City not found!");
  }
}

// --- Function to fetch weather by location ---
function getWeatherByLocation(lat, lon) {
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
  fetch(url)
    .then(res => res.json())
    .then(data => displayWeather(data))
    .catch(err => console.error(err));
}

// --- Function to display weather data ---
function displayWeather(data) {
  cityName.textContent = `${data.name}, ${data.sys.country}`;
  date.textContent = new Date().toLocaleString();
  temperature.textContent = `${data.main.temp}°C`;
  condition.textContent = `Condition: ${data.weather[0].main}`;
  humidity.textContent = `Humidity: ${data.main.humidity}%`;
  wind.textContent = `Wind: ${data.wind.speed} m/s`;
}

// --- Event listener for search ---
searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) getWeather(city);
});

// --- Get user's current location ---
window.onload = function () {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        getWeatherByLocation(lat, lon);
      },
      (err) => {
        console.warn(err);
        alert("Location access denied. Please search manually.");
      }
    );
  }
};
