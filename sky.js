/*==========================================
            SKYCAST
        Premium Weather App
==========================================*/

const API_KEY = "89436602c4b6d66b847c609712ddd001";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

// Elements
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const loading = document.getElementById("loading");
const error = document.getElementById("error");
const weatherContainer = document.getElementById("weatherContainer");

const city = document.getElementById("city");
const country = document.getElementById("country");
const temp = document.getElementById("temp");
const condition = document.getElementById("condition");
const icon = document.getElementById("icon");

const feelsLike = document.getElementById("feelsLike");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const pressure = document.getElementById("pressure");
const visibility = document.getElementById("visibility");
const clouds = document.getElementById("clouds");
const sunrise = document.getElementById("sunrise");
const sunset = document.getElementById("sunset");
const date = document.getElementById("date");
const time = document.getElementById("time");


//==============================
// Events
//==============================

searchBtn.addEventListener("click", () => {
    searchWeather();
});

cityInput.addEventListener("keydown", (e) => {

    if (e.key === "Enter") {
        searchWeather();
    }

});

window.addEventListener("load", () => {

    cityInput.focus();

});


//==============================
// Search
//==============================

async function searchWeather() {

    const cityName = cityInput.value.trim();

    if (cityName === "") {

        showError("Please enter a city name.");

        return;
    }

    hideError();

    showLoading();

    try {

        const response = await fetch(
            `${BASE_URL}?q=${cityName}&appid=${API_KEY}&units=metric`
        );

        if (!response.ok) {

            throw new Error("City not found");

        }

        const data = await response.json();

        displayWeather(data);

    }

    catch (err) {

        if (!navigator.onLine) {

            showError("No internet connection.");

        }

        else {

            showError(err.message);

        }

    }

    finally {

        hideLoading();

    }

}


//==============================
// Display
//==============================

function displayWeather(data) {

    weatherContainer.classList.remove("hidden");

    city.textContent = data.name;

    country.textContent = data.sys.country;

    temp.textContent = `${Math.round(data.main.temp)}°C`;

    condition.textContent = capitalize(data.weather[0].description);

    icon.src =
        `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

    feelsLike.textContent =
        `${Math.round(data.main.feels_like)}°C`;

    humidity.textContent =
        `${data.main.humidity}%`;

    wind.textContent =
        `${data.wind.speed} m/s`;

    pressure.textContent =
        `${data.main.pressure} hPa`;

    visibility.textContent =
        `${(data.visibility / 1000).toFixed(1)} km`;

    clouds.textContent =
        `${data.clouds.all}%`;

        sunrise.textContent = formatTime(data.sys.sunrise, data.timezone);

        sunset.textContent = formatTime(data.sys.sunset, data.timezone);

    date.textContent =
        currentDate();

    time.textContent =
        localTime(data.timezone);

    // changeBackground(data.weather[0].main);

}


//==============================
// Helpers
//==============================

function formatTime(unix, timezoneOffset) {

    const date = new Date((unix + timezoneOffset) * 1000);

    return date.toUTCString().slice(17, 22);

}


function currentDate() {

    return new Date().toLocaleDateString(undefined, {

        weekday: "long",

        day: "numeric",

        month: "long",

        year: "numeric"

    });

}


function localTime(offset) {

    const utc = new Date().getTime();

    const local = utc + (offset * 1000);

    return new Date(local).toUTCString().slice(17, 22);

}


function capitalize(str) {

    return str
        .split(" ")
        .map(word =>
            word.charAt(0).toUpperCase() +
            word.slice(1))
        .join(" ");

}


//==============================
// Loading
//==============================

function showLoading() {

    loading.classList.remove("hidden");

    weatherContainer.classList.add("hidden");

    searchBtn.disabled = true;

}


function hideLoading() {

    loading.classList.add("hidden");

    searchBtn.disabled = false;

}


//==============================
// Error
//==============================

function showError(message) {

    weatherContainer.classList.add("hidden");

    error.classList.remove("hidden");

    error.textContent = message;

}


function hideError() {

    error.classList.add("hidden");

    error.textContent = "";

}


//==============================
// Dynamic Background
//==============================

function changeBackground(weather) {

    const bg = document.querySelector(".animated-bg");

    switch (weather.toLowerCase()) {

        case "clear":

            bg.style.background =
                "linear-gradient(-45deg,#1d4ed8,#38bdf8,#7dd3fc,#0ea5e9)";
            break;

        case "clouds":

            bg.style.background =
                "linear-gradient(-45deg,#475569,#64748b,#94a3b8,#cbd5e1)";
            break;

        case "rain":

        case "drizzle":

            bg.style.background =
                "linear-gradient(-45deg,#0f172a,#334155,#2563eb,#1e3a8a)";
            break;

        case "snow":

            bg.style.background =
                "linear-gradient(-45deg,#cbd5e1,#e2e8f0,#ffffff,#94a3b8)";
            break;

        case "thunderstorm":

            bg.style.background =
                "linear-gradient(-45deg,#020617,#1e293b,#312e81,#000000)";
            break;

        case "mist":

        case "fog":

        case "haze":

            bg.style.background =
                "linear-gradient(-45deg,#6b7280,#9ca3af,#d1d5db,#94a3b8)";
            break;

        default:

            bg.style.background =
                "linear-gradient(-45deg,#0f172a,#1e3a8a,#7c3aed,#06b6d4)";

    }

    bg.style.backgroundSize = "400% 400%";

}


//==============================
// Optional Default City
//==============================

cityInput.value = "Bengaluru";
searchWeather();