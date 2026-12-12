import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [query, setQuery] = useState("London"); 
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  const API_KEY = "75e1bb51afc6abf5fbafb0d35108b317"; 

  useEffect(() => {
    const fetchWeather = async () => {
      if (!query) return;

      setLoading(true);
      setError("");

      try {
        const res = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${query}&appid=${API_KEY}&units=metric`
        );

        if (!res.ok) throw new Error("City not found");

        const data = await res.json();
        setWeather(data);
      } catch (err) {
        setError("❌ Could not fetch weather data. Please check the city name.");
        setWeather(null);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [query]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim() !== "") {
      setQuery(city.trim());
      setCity("");
    }
  };

  return (
    <div className={`app ${darkMode ? "dark" : "light"}`}>
      <header>
        <h1>🌤 Weather App</h1>
        <button className="toggle-btn" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
      </header>

      <form onSubmit={handleSubmit} className="search-form">
        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {loading && <p>Loading weather data...</p>}
      {error && <p className="error">{error}</p>}

      {weather && !loading && !error && (
        <div className="weather-card">
          <h2>{weather.name}</h2>
          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt={weather.weather[0].description}
          />
          <p className="temp">{Math.round(weather.main.temp)}°C</p>
          <p className="desc">{weather.weather[0].description}</p>
        </div>
      )}
    </div>
  );
}

export default App;
