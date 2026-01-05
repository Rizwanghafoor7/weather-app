import React from 'react';

export default function ForecastCard({ day }) {
  return (
    <div className="forecast-card card">
      <p>{day.date}</p>
      <p>Temp: {day.temp2m}°C</p>
      <p>{day.weather}</p>
    </div>
  );
}
