const axios = require('axios');
const city = process.argv[2];

if (!city) {
  console.error("Please provide a city name. Example: node index.js London");
  process.exit(1);
}

const API_KEY = "e4a1b93948d84937530e69198562d9d8"; // Get free API key from https://openweathermap.org/api
const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

async function getWeather() {
  try {
    const response = await axios.get(url);
    const data = response.data;
    console.log(`Weather in ${data.name}: ${data.main.temp}°C, ${data.weather[0].description}`);
  } catch (error) {
    if (error.response && error.response.status === 404) {
      console.error("City not found. Please check the city name.");
    } else {
      console.error("Error fetching weather data:", error.message);
    }
  }
}

getWeather();
