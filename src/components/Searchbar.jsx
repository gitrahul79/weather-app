import { useState } from "react";
import axios from "axios";

const GEO_KEY = "97081b3607324708bf896a0990aa3153";
const WEATHER_KEY = "bc80bfd50cfbb655444abbaf577871a8";

// Kolkata center coordinates
const KOLKATA_LAT = 22.5726;
const KOLKATA_LON = 88.3639;
const RADIUS = 60000;   // ⭐ Expanded to 60 KM

function SearchBar({ setLocation, setWeather }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const handleChange = async (e) => {
    const value = e.target.value;
    setQuery(value);

    if (value.length < 2) {
      setResults([]);
      return;
    }

    try {
      const url = 
        `https://api.geoapify.com/v1/geocode/autocomplete?text=${value}&filter=circle:${KOLKATA_LON},${KOLKATA_LAT},${RADIUS}&limit=10&apiKey=${GEO_KEY}`;

      const res = await axios.get(url);
      setResults(res.data.features || []);
    } catch (err) {
      console.error("Geo API Error:", err);
      setResults([]);
    }
  };

  const selectPlace = async (place) => {
    const { lat, lon, formatted } = place.properties;

    setQuery(formatted);
    setResults([]);
    setLocation({ lat, lon });

    try {
      const weatherURL = 
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${WEATHER_KEY}`;

      const weatherRes = await axios.get(weatherURL);
      setWeather(weatherRes.data);
    } catch (err) {
      console.error("Weather API Error:", err);
    }
  };

  return (
    <div>
      <input
        value={query}
        onChange={handleChange}
        placeholder="Search within 60 km of Kolkata…"
      />

      <ul>
        {results.map((place, index) => (
          <li key={index} onClick={() => selectPlace(place)}>
            {place.properties.formatted}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SearchBar;
