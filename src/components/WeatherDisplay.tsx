import React from 'react';
import { WeatherData } from '../App';

interface WeatherDisplayProps {
  weather: WeatherData;
}

const WeatherDisplay: React.FC<WeatherDisplayProps> = ({ weather }) => {
  return (
    <div className="weather-card">
      <h2>{weather.name}</h2>
      <img src={weather.icon} alt={weather.description} />
      <p>{Math.round(weather.temp)}°C</p>
      <p>{weather.description}</p>
    </div>
  );
};

export default WeatherDisplay;
