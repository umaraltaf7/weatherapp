import React from "react";

export default function CurrentWeather({ data }) {
  if (!data) return null;

  return (
    <div className="weather-main-info">
      <h1>
        {Math.round(data.main.temp)}
        <span className="temp-unit">°C</span>
      </h1>
      <div className="weather-condition">
        {data.weather[0].main}
      </div>
      <div className="weather-description">
        {data.weather[0].description}
      </div>
      <div className="weather-location">
        <span className="location-icon">📍</span>
        {data.name}, {data.sys.country}
      </div>
    </div>
  );
}
