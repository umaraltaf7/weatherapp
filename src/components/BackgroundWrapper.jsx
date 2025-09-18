import { useState, useEffect } from "react";
import { getBackground, getTimeOfDay } from "../utils/weatherBackgrounds";
import "../App.css";

export default function BackgroundWrapper({ condition, timezone, children }) {
  const [timeOfDay, setTimeOfDay] = useState(null);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update timeOfDay when timezone changes or initially
  useEffect(() => {
    setTimeOfDay(getTimeOfDay(timezone));
  }, [timezone]);

  // Update time every minute to keep backgrounds current
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setCurrentTime(now);
      setTimeOfDay(getTimeOfDay(timezone));
    }, 60000); // Update every minute

    return () => clearInterval(interval);
  }, [timezone]);

  const bgGradient = getBackground(condition, timeOfDay);

  // Generate animated elements based on weather and time
  const getAnimatedElements = () => {
    const elements = [];
    
    // Don't render time-based elements until we have a valid timeOfDay
    if (!timeOfDay) return elements;
    
    // Time-specific base elements
    if (timeOfDay === 'morning') {
      elements.push(
        <div key="morning-sun" className="morning-sun">
          <div className="sun-orb"></div>
          <div className="sun-rays-morning"></div>
        </div>
      );
      elements.push(
        <div key="morning-birds" className="birds-container">
          {Array.from({ length: 5 }, (_, i) => (
            <div key={i} className={`bird bird-${i + 1}`}>🐦</div>
          ))}
        </div>
      );
    }

    if (timeOfDay === 'day') {
      elements.push(
        <div key="day-sun" className="day-sun">
          <div className="sun-orb bright"></div>
          <div className="sun-rays-day"></div>
        </div>
      );
    }

    if (timeOfDay === 'evening') {
      elements.push(
        <div key="evening-sun" className="evening-sun">
          <div className="sun-orb sunset"></div>
          <div className="sun-rays-evening"></div>
        </div>
      );
      elements.push(
        <div key="evening-particles" className="evening-particles">
          {Array.from({ length: 20 }, (_, i) => (
            <div key={i} className={`particle particle-${i % 4}`}></div>
          ))}
        </div>
      );
    }

    if (timeOfDay === 'night') {
      elements.push(
        <div key="moon" className="moon-container">
          <div className="moon"></div>
          <div className="moon-glow"></div>
        </div>
      );
      elements.push(
        <div key="stars" className="stars-container">
          {Array.from({ length: 50 }, (_, i) => (
            <div key={i} className={`star star-${i % 5}`}>✦</div>
          ))}
        </div>
      );
      elements.push(
        <div key="shooting-stars" className="shooting-stars">
          {Array.from({ length: 3 }, (_, i) => (
            <div key={i} className={`shooting-star shooting-star-${i + 1}`}></div>
          ))}
        </div>
      );
    }

    // Base clouds (intensity varies by time)
    const cloudOpacity = timeOfDay === 'night' ? 0.3 : timeOfDay === 'evening' ? 0.5 : 0.6;
    elements.push(
      <div key="clouds" className="clouds-container" style={{ opacity: cloudOpacity }}>
        <div className="cloud cloud1"></div>
        <div className="cloud cloud2"></div>
        <div className="cloud cloud3"></div>
        <div className="cloud cloud4"></div>
        <div className="cloud cloud5"></div>
      </div>
    );

    // Weather-specific animations
    if (condition?.toLowerCase().includes('rain')) {
      elements.push(
        <div key="rain" className="rain-container">
          {Array.from({ length: 150 }, (_, i) => (
            <div key={i} className={`raindrop raindrop-${i % 10}`}></div>
          ))}
        </div>
      );
      elements.push(
        <div key="rain-ripples" className="rain-ripples">
          {Array.from({ length: 10 }, (_, i) => (
            <div key={i} className={`ripple ripple-${i % 3}`}></div>
          ))}
        </div>
      );
    }

    if (condition?.toLowerCase().includes('snow')) {
      elements.push(
        <div key="snow" className="snow-container">
          {Array.from({ length: 80 }, (_, i) => (
            <div key={i} className={`snowflake snowflake-${i % 8}`}>❄</div>
          ))}
        </div>
      );
      elements.push(
        <div key="snow-ground" className="snow-ground"></div>
      );
    }

    if (condition?.toLowerCase().includes('thunder') || condition?.toLowerCase().includes('storm')) {
      elements.push(
        <div key="lightning" className="lightning-container">
          <div className="lightning-flash"></div>
          <div className="lightning-bolt lightning-bolt-1"></div>
          <div className="lightning-bolt lightning-bolt-2"></div>
        </div>
      );
      elements.push(
        <div key="storm-clouds" className="storm-clouds">
          <div className="storm-cloud storm-cloud-1"></div>
          <div className="storm-cloud storm-cloud-2"></div>
        </div>
      );
    }

    if (condition?.toLowerCase().includes('mist') || condition?.toLowerCase().includes('fog')) {
      elements.push(
        <div key="fog" className="fog-container">
          <div className="fog-layer fog-layer-1"></div>
          <div className="fog-layer fog-layer-2"></div>
          <div className="fog-layer fog-layer-3"></div>
        </div>
      );
    }

    // Wind effects for windy conditions
    if (condition?.toLowerCase().includes('wind')) {
      elements.push(
        <div key="wind-lines" className="wind-lines">
          {Array.from({ length: 15 }, (_, i) => (
            <div key={i} className={`wind-line wind-line-${i % 3}`}></div>
          ))}
        </div>
      );
    }

    return elements;
  };

  return (
    <div
      className="background-wrapper"
      style={{
        background: bgGradient || "#87CEEB",
        minHeight: "100vh",
        transition: "background 1.2s ease-in-out",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Animated elements */}
      {getAnimatedElements()}
      
      {/* Content overlay */}
      <div className="overlay">{children}</div>
    </div>
  )
}
