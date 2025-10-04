async function weatherSearch() {
    const city = document.getElementById("cityInput").value;
    const apiKey = "362f2474825cc0e8cc6dc648116076da"; // Get one free from openweathermap.org
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  
    const weatherBox = document.getElementById("weatherResult");
    const cityName = document.getElementById("cityName");
    const weatherIcon = document.getElementById("weatherIcon");
    const temperature = document.getElementById("temperature");
    const description = document.getElementById("description");
    const humidity = document.getElementById("humidity");
  
    try {
      const response = await fetch(url);
      const data = await response.json();
  
      if (data.cod === "404") {
        weatherBox.classList.remove("hidden");
        cityName.textContent = "City not found 😢";
        weatherIcon.src = "";
        temperature.textContent = "";
        description.textContent = "";
        humidity.textContent = "";
        return;
      }
  
      cityName.textContent = `${data.name}, ${data.sys.country}`;
      temperature.textContent = `🌡 Temperature: ${data.main.temp}°C`;
      description.textContent = `☁️ Condition: ${data.weather[0].description}`;
      humidity.textContent = `💧 Humidity: ${data.main.humidity}%`;
      weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
  
      weatherBox.classList.remove("hidden");
    } catch (error) {
      console.error("Error fetching weather:", error);
    }
  }
  