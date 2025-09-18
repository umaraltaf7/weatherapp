export default function ForecastCard({ day, high, low, icon, condition }) {
  return (
    <div className="forecast-card">
      <div className="forecast-day">{day}</div>
      <img
        className="forecast-icon"
        src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
        alt="weather icon"
      />
      <div className="forecast-temps">
        <div className="forecast-high">{high}°</div>
        <div className="forecast-low">{low}°</div>
      </div>
      <div className="forecast-condition">{condition}</div>
    </div>
  );
}
