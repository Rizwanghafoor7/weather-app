import React, { useState } from "react";

function Home() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch weather function
  const getWeather = async (e) => {
    e.preventDefault();
    if (!city) {
      alert("Please enter a city name");
      return;
    }

    setLoading(true);
    setWeather(null);
    setForecast([]);

    try {
      // Step 1: City → Lat/Lon using Open-Meteo Geocoding
      const geoURL = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`;
      const geoRes = await fetch(geoURL);
      const geoData = await geoRes.json();

      if (!geoData.results || geoData.results.length === 0) {
        alert("City not found");
        setLoading(false);
        return;
      }

      const lat = geoData.results[0].latitude;
      const lon = geoData.results[0].longitude;

      // Step 2: Fetch 7Timer weather
      const weatherURL = `https://www.7timer.info/bin/api.pl?lon=${lon}&lat=${lat}&product=civillight&output=json`;
      const weatherRes = await fetch(weatherURL);
      const weatherData = await weatherRes.json();

      // Step 3: Set state
      setWeather({
        city: geoData.results[0].name,
        condition: weatherData.dataseries[0].weather,
        tempMin: weatherData.dataseries[0].temp2m.min,
        tempMax: weatherData.dataseries[0].temp2m.max,
      });

      const forecastArr = weatherData.dataseries.map((day) => ({
        date: day.date,
        weather: day.weather,
        tempMin: day.temp2m.min,
        tempMax: day.temp2m.max,
      }));

      setForecast(forecastArr);
      setLoading(false);
    } catch (err) {
      console.error(err);
      alert("Error fetching weather data");
      setLoading(false);
    }
  };

  return (
    <div className="home-container">
      <h1>Mossam App
        with Rizwan Ali
      </h1>

      {/* Search Bar */}
      <form onSubmit={getWeather} className="search-bar">
        <input
          type="text"
          placeholder="Enter city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button className="searchbtn"  type="submit">Search</button>
      </form>

      {/* Loading State */}
      {loading && <p>Loading weather data...</p>}

      {/* Current Weather */}
      {weather && (
        <div id="currentWeather" className="card">
          <h2>{weather.city}</h2>
          <p>Weather: {weather.condition}</p>
          <p>
            Temp: {weather.tempMin}°C - {weather.tempMax}°C
          </p>
        </div>
      )}

      {/* 7-day Forecast */}
      {forecast.length > 0 && (
        <div id="forecast" className="forecast-list">
          {forecast.map((day, idx) => (
            <div key={idx} className="card">
              <p>
                <strong>Date:</strong> {day.date}
              </p>
              <p>{day.weather}</p>
              <p>
                {day.tempMin}°C - {day.tempMax}°C
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;
