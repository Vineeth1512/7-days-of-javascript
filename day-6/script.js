const checkweatherBtn = document.getElementById("checkWeatherBtn");

console.log("checkWeatherBtn : ", checkWeatherBtn);

const cityInput = document.querySelector("#cityInput");

console.log("cityInput", cityInput);
const weatherResult = document.getElementById("weatherResult");
const cityName = document.getElementById("cityName");
const temperatureElement = document.getElementById("temperature");
const description = document.getElementById("description");

console.log(weatherResult, cityName, description);

const errorMessage = document.getElementById("errorMessage");

console.log("errorMessage ", errorMessage);

checkweatherBtn.addEventListener("click", async function () {
  const city = cityInput.value.trim();

  if (!city) {
    errorMessage.innerText = "please enter the city name..";
    errorMessage.classList.remove("hidden");
    return;
  }

  console.log(typeof city);

  if (typeof city !== "string") {
    errorMessage.innerText = "Invalid city Name";
    errorMessage.classList.remove("hidden");
    return;
  }

  const cityPattern = /^[a-zA-Z\s'-]+$/;

  console.log("cityPattern ", cityPattern.test(city));

  if (!cityPattern.test(city)) {
    errorMessage.innerText = "Please enter a valid city name!";

    errorMessage.classList.remove("hidden");
    return;
  }
  errorMessage.classList.add("hidden");
  weatherResult.classList.add("hidden");
  console.log("city : ", city);

  try {
    const weather = await getWeather(city);

    const { location, temperature, weatherCode } = weather;
    cityName.innerText = location.name;
    temperatureElement.innerText = `🌡 Temperature: ${temperature}°C`;

    weatherResult.classList.remove("hidden");
    console.log("Weather : ", weather);
  } catch (error) {
    showError(error.message);
  }
});
function showError(message) {
  errorMessage.innerText = `${message}`;
  errorMessage.classList.remove("hidden");
}

async function getWeather(city) {
  console.log("encodeURIComponent", encodeURIComponent(city));

  try {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;

    const response = await fetch(url);

    console.log("Response : ", response);

    if (!response.ok) {
      throw new Error("Unable to find City...");
    }
    const data = await response.json();
    console.log("Data", data);

    if (!data.results || data.results.length === 0) {
      throw new Error("City Not found..");
    }

    const location = data.results[0];

    const weatherUrl =
      `https://api.open-meteo.com/v1/forecast` +
      `?latitude=${location.latitude}` +
      `&longitude=${location.longitude}` +
      `&current=temperature_2m,weather_code` +
      `&temperature_unit=celsius`;

    const weatherResponse = await fetch(weatherUrl);

    if (!weatherResponse.ok) {
      throw new Error("Unable to fetch weather Data");
    }

    const weatherData = await weatherResponse.json();

    const temperature = weatherData?.current?.temperature_2m;
    const weatherCode = weatherData?.current?.weather_code;

    if (temperature === undefined || weatherCode === undefined) {
      throw new Error("Weather data is incomplete!");
    }

    return {
      location,
      temperature,
      weatherData,
    };
  } catch (error) {
    console.log("Weather Error ", error.message);

    throw error;
  }
}
