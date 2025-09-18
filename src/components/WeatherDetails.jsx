import { useState, useEffect } from "react";
import { getTimeOfDay } from "../utils/weatherBackgrounds";

export function WindStatus({ speed }) {
  return (
    <div className="widget">
      <div className="widget-title">
        <span className="widget-icon">💨</span>
        Wind status
      </div>
      <div className="wind-gauge">
        <div className="wind-circle">
          <div className="wind-value">
            <div className="wind-speed">{speed}</div>
            <div className="wind-unit">km/h</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SunTimes({ sunrise, sunset, timezone }) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [timeOfDay, setTimeOfDay] = useState(getTimeOfDay());

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
      setTimeOfDay(getTimeOfDay());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const sunriseTime = new Date(sunrise * 1000);
  const sunsetTime = new Date(sunset * 1000);

  // Calculate sun position (0-100%)
  const dayStart = sunriseTime.getTime();
  const dayEnd = sunsetTime.getTime();
  const currentTimeMs = currentTime.getTime();

  let sunPosition = 0;
  if (currentTimeMs >= dayStart && currentTimeMs <= dayEnd) {
    sunPosition = ((currentTimeMs - dayStart) / (dayEnd - dayStart)) * 100;
  } else if (currentTimeMs > dayEnd) {
    sunPosition = 100;
  }

  // Calculate current time in the searched city's timezone
  // Get current UTC time in ms
  const utcTime = currentTime.getTime() + currentTime.getTimezoneOffset() * 60000;
  // Add timezone offset (in seconds) converted to ms
  const cityTime = new Date(utcTime + timezone * 1000);

  const displayTime = cityTime.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  });

  // Get time of day based on city's timezone
  const cityTimeOfDay = getTimeOfDay(timezone);

  // Get appropriate emoji based on time of day
  const getTimeEmoji = () => {
    switch (cityTimeOfDay) {
      case 'morning':
        return '🌅'; // sunrise
      case 'day':
        return '☀️'; // bright sun
      case 'evening':
        return '🌇'; // sunset
      case 'night':
        return '🌙'; // moon
      default:
        return '🌞'; // default sun
    }
  };

  return (
    <div className="widget">
      <div className="widget-title">
        <span className="widget-icon">🌅</span>
        Sunrise & Sunset
      </div>
      <div className="sun-times">
        <div className="sun-time">
          <div className="sun-time-label">Sunrise</div>
          <div className="sun-time-value">
            {sunriseTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
        </div>
        <div className="sun-time">
          <div className="sun-time-label">Sunset</div>
          <div className="sun-time-value">
            {sunsetTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
        </div>
      </div>
      <div className="sun-arc">
        <div className="sun-path"></div>
        <div
          className="sun-position"
          style={{ left: `${Math.max(0, Math.min(100, sunPosition))}%` }}
        ></div>
      </div>
      <div className="current-time-below-line">
        <span className="small-sun">{getTimeEmoji()}</span>
        <span className="current-time-value">{displayTime}</span>
      </div>
    </div>
  );
}
