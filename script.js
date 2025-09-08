function getWeather() {
  const apikey = `6dbe09a4814d4c5539fe72d597473dc6`;
  const city = document.getElementById("city").value;
  if (!city) {
    alert("Please enter a city");
    return;
  }

  const currentWeatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}`;
  const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apikey}`;

  fetch(currentWeatherUrl)
    .then(response => response.json())
    .then(data => {
      displayWeather(data);
    })
    .catch(error => {
      console.error("Error fetching current weather data:", error);
      alert("Error fetching current weather data. Please try again later.");
    });

  fetch(forecastUrl)
    .then(response => response.json())
    .then(data => {
      displayHourlyForecast(data.list);
    })
    .catch(error => {
      console.error("Error fetching forecast data:", error);
      alert("Error fetching forecast data. Please try again later.");
    });
}

function displayWeather(data) {
  const tempDivInfo = document.getElementById("temp-div");
  const weatherDivInfo = document.getElementById("weather-info");
  const weatherIcon = document.getElementById("weather-icon");
  const hourlyForecastDiv = document.getElementById("hourly-forcast");

  // clear previous content
  weatherDivInfo.innerHTML = ``;
  tempDivInfo.innerHTML = ``;
  hourlyForecastDiv.innerHTML = ``;

  if (data.cod === "404") {
    alert("City not found. Please enter a valid city name.");
    return;
  }

  const cityName = data.name;
  const temperature = Math.round(data.main.temp - 273.15);
  const description = data.weather[0].description;
  const iconCode = data.weather[0].icon;
  const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;

  tempDivInfo.innerHTML = `<p>${temperature}°C</p>`;
  weatherDivInfo.innerHTML = `<p>${cityName}</p>
  <p>${description}</p>
  `;
  

  weatherIcon.src = iconUrl;
  weatherIcon.alt = description;
  showImage();
}

function displayHourlyForecast(hourlyData) {
  const hourlyForecastDiv = document.getElementById("hourly-forcast");
  
    
   const next24Hour =  hourlyData.slice(0, 8);
   console.log(next24Hour);
    next24Hour.forEach(item => {
    const dateTime = new Date(item.dt*1000);
    const hour = dateTime.getHours();
    const temp = Math.round(item.main.temp - 273.15);
    const iconCode = item.weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;

    const hourlyItemHtml = `<div class="hourly-item">
    <span>${hour}:00</span>
    <img src="${iconUrl}" alt="${item.weather[0].description}" class="hourly-icon">
    <span>${temp}°C</span>
  </div>`;
    hourlyForecastDiv.innerHTML += `${hourlyItemHtml}
      `
  });
}
function showImage() {
  const weatherIcon = document.getElementById("weather-icon");
  weatherIcon.style.display = "block";
}
