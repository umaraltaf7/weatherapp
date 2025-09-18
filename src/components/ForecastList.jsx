import ForecastCard from "./ForecastCard";

export default function ForecastList({ forecast }) {
  return (
    <div className="forecast-container">
      <div className="forecast-row">
        {forecast.map((day, i) => (
          <ForecastCard
            key={i}
            day={new Date(day.dt * 1000).toLocaleDateString("en-US", {
              weekday: "short",
            })}
            high={Math.round(day.temp.max)}
            low={Math.round(day.temp.min)}
            icon={day.weather[0].icon}
            condition={day.weather[0].main}
          />
        ))}
      </div>
    </div>
  );
}
