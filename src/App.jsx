import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import CurrentWeather from "./components/CurrentWeather";
import { WindStatus, SunTimes } from "./components/WeatherDetails";
import ForecastList from "./components/ForecastList";
import Loader from "./components/Loader";
import BackgroundWrapper from "./components/BackgroundWrapper";
import "./App.css";

export default function App() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);

  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

  async function fetchWeather(city = "New York") {
    setLoading(true);
    try {
      // Current weather
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
      );
      const data = await res.json();

      if (data.cod === 200) {
        // Set weather data immediately to provide timezone for background
        setWeather(data);

        // 5-day forecast (using forecast API instead of deprecated One Call)
        if (data.coord) {
          const forecastRes = await fetch(
            `https://api.openweathermap.org/data/2.5/forecast?lat=${data.coord.lat}&lon=${data.coord.lon}&units=metric&appid=${API_KEY}`
          );
          const forecastData = await forecastRes.json();

          // Process 5-day forecast data to get daily forecasts
          const dailyForecasts = [];
          const processedDates = new Set();

          forecastData.list.forEach(item => {
            const date = new Date(item.dt * 1000).toDateString();
            if (!processedDates.has(date) && dailyForecasts.length < 7) {
              processedDates.add(date);
              dailyForecasts.push({
                dt: item.dt,
                temp: {
                  max: item.main.temp_max,
                  min: item.main.temp_min
                },
                weather: item.weather
              });
            }
          });

          setForecast(dailyForecasts);
        }
      } else {
        // City not found or API error
        alert(`City "${city}" not found. Please check the spelling and try again.`);
        setWeather(null);
        setForecast(null);
      }
    } catch (err) {
      console.error(err);
      alert("Failed to fetch weather data. Please check your internet connection and try again.");
      setWeather(null);
      setForecast(null);
    }
    setLoading(false);
  }

  useEffect(() => {
    fetchWeather();
  }, []);

  return (
    <BackgroundWrapper 
      condition={weather?.weather?.[0].main}
      timezone={weather?.timezone}
    >
      <div className="app-wrapper">
        <SearchBar onSearch={fetchWeather} />
        {loading && <Loader />}
        {weather && (
          <>
            <div className="main-weather-container">
              <CurrentWeather data={weather} />
              <div className="weather-widgets">
                <WindStatus speed={weather.wind.speed} />
                <SunTimes
                  sunrise={weather.sys.sunrise}
                  sunset={weather.sys.sunset}
                  timezone={weather.timezone}
                />
              </div>
            </div>
          </>
        )}
        {forecast && <ForecastList forecast={forecast} />}
      </div>
    </BackgroundWrapper>
  );
}
