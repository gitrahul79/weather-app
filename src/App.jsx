import React, { useState } from "react";

import LocationInfo from "./components/location";
import MapView from "./components/MapView";
import SearchBar from "./components/Searchbar";
import WeatherCard from "./components/WeatherCard";
import "./main.css";

function App() {
  const [location, setLocation] = useState({
    lat: 22.5726,
    lon: 88.3639,
  });
  const [weather, setWeather] = useState(null);

  return (
    <div className="app-wrapper">
      <div className="app-container">
        <h1 className="app-title">🌤️ Weather App</h1>

        <SearchBar setLocation={setLocation} setWeather={setWeather} />
        <p>Latitude: {location.lat}</p>
        <p>Longitude: {location.lon}</p>

        <MapView lat={location.lat} lon={location.lon} />

        <WeatherCard weather={weather} />
      </div>
    </div>
  );
}

export default App;
