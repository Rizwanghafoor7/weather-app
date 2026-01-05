import React from 'react';

export default function CurrentWeather({ data }) {
  if (!data) return null;

  const { temp2m, wind10m_max, weather } = data.dataseries[0];

  return (
    <div className="current-weather card">
      <h2>Current Weather</h2>
      <p>Temperature: {temp2m}°C</p>
      <p>Weather: {weather}</p>
      <p>Wind: {wind10m_max} m/s</p>
    </div>
  );
}
