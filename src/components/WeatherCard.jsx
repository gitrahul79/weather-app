function WeatherCard({ weather }) {
  if (!weather) {
    return (
      <div className="weather-card">
        <h3>City Name</h3>
        <p>Description</p>
        <h2>--°C</h2>
        <p>Humidity: --%</p>
      </div>
    );
  }

  return (
    <div className="weather-card">
      <h3>{weather.name}</h3>

      <p>{weather.weather?.[0]?.description}</p>

      <h2>{Math.round(weather.main.temp)}°C</h2>

      <p>Humidity: {weather.main.humidity}%</p>
    </div>
  );
}

export default WeatherCard;
