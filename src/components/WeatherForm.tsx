import React, { useState } from 'react';

interface WeatherFormProps {
  fetchWeather: (city: string) => void;
}

const WeatherForm: React.FC<WeatherFormProps> = ({ fetchWeather }) => {
  const [city, setCity] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!city) return;
    fetchWeather(city);
    setCity('');
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        type="text"
        placeholder="Enter city..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button type="submit">Get Weather</button>
    </form>
  );
};

export default WeatherForm;
