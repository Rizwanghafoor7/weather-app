import React from 'react';
import ForecastCard from './ForecastCard';

export default function ForecastList({ forecast }) {
  if (!forecast) return null;

  return (
    <div className="forecast-list">
      {forecast.map((day, index) => (
        <ForecastCard key={index} day={day} />
      ))}
    </div>
  );
}
