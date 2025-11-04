// import { useState,useEffect } from "react"
// const  Wheather=()=>{
//     let [wheather,Setwheather]=useState("");
//     let [change,setchange]=useState("");
//     let api={
//         key:"954d5006f98743b34d9507dd7ae097cf",
//         url:"https://api.openweathermap.org/data/2.5/weather"
//     };
//     function getWheather()
//     {
//         fetch(`${api.url}?q=${change}&appid=${api.key}`)
//         .then(res=>res.json())
//         .then(data=>Setwheather(data))
//     }
//     return(
//         <>
//         <input type="text" placeholder="search city" onChange={e=>setchange(e.target.value)}>
//         </input>
//         <button onClick={getWheather}>searchwheather</button>
//         </>
//     )
// }
// export default Wheather;
// import { useState } from "react";

// const Weather = () => {
//   const [weather, setWeather] = useState({});
//   const [city, setCity] = useState("");

//   const api = {
//     key: "954d5006f98743b34d9507dd7ae097cf",
//     url: "https://api.openweathermap.org/data/2.5/weather",
//   };
// console.log(Weather)
//   const getWeather = () => {
//     if (!city) return;
//     fetch(`${api.url}?q=${city}&appid=${api.key}&units=metric`)
//       .then((res) => res.json())
//       .then((data) => {
//         console.log(data);
//         setWeather(data);
//       })
//       .catch((err) => console.error("Error fetching weather:", err));
//   };

//   return (
//     <>
//       <h2>🌤️ Weather App</h2>
//       <input
//         type="text"
//         placeholder="Enter city name"
//         value={city}
//         onChange={(e) => setCity(e.target.value)}
//         style={{ padding: "8px", marginRight: "8px" }}
//       />
//       <button onClick={getWeather}>Search Weather</button>
//       {

//     weather&&weather.main?(
//         <>
//         <p>{weather.main.temp}</p>
//         <p>{weather.name}</p>
//         <p>Humidity: {weather.main.humidity}%</p>
//         <p>Wind Speed: {weather.wind.speed} m/s</p>
//         </>
//     ):<p>loading!!!</p>
//       }
//     </>
//   );
// };

// export default Weather;

import React, { useState } from "react";
import "./Weather.css";

export default function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const api = {
    key: "954d5006f98743b34d9507dd7ae097cf",
    url: "https://api.openweathermap.org/data/2.5/weather",
  };

  const fetchWeather = async () => {
    if (!city) return;
    setLoading(true);
    setError(null);
    setWeather(null);

    try {
      const res = await fetch(
        `${api.url}?q=${encodeURIComponent(city)}&appid=${api.key}&units=metric`
      );
      const data = await res.json();
      if (data.cod !== 200) {
        setError(data.message || "Failed to fetch");
      } else {
        setWeather(data);
      }
    } catch (err) {
      setError("Network error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`weather-container ${getWeatherClass(weather)}`}>
      <div className="weather-card" role="region" aria-label="weather card">
        <h1 className="title">🌦️ Weather App</h1>

        <div className="input-section">
          <input
            type="text"
            placeholder="Enter city name"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && fetchWeather()}
            aria-label="City name"
          />
          <button onClick={fetchWeather} disabled={loading} aria-disabled={loading}>
            {loading ? "Loading..." : "Search"}
          </button>
        </div>

        {error && <p className="error">⚠️ {error}</p>}

        {/* Safe conditional rendering */}
        {weather && !error && (
          <div className="weather-info" aria-live="polite">
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12 }}>
              {/* weather icon (from OpenWeatherMap) */}
              {weather.weather?.[0]?.icon && (
                <img
                  src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                  alt={weather.weather[0].description || "weather icon"}
                  width="64"
                  height="64"
                  style={{ filter: getIconFilter(getWeatherClass(weather)) }}
                />
              )}

              <div>
                <h2>
                  {weather.name}, {weather.sys?.country}
                </h2>
                <p style={{ margin: 0, opacity: 0.9 }}>
                  {weather.weather[0].main} — {capitalize(weather.weather[0].description)}
                </p>
              </div>
            </div>

            <p className="temp">{Math.round(weather.main.temp)}°C</p>

            <div className="details" style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 8 }}>
              <div>💨 <strong>Wind</strong>: {weather.wind.speed} m/s</div>
              <div>💧 <strong>Humidity</strong>: {weather.main.humidity}%</div>
              <div>🌡️ <strong>Pressure</strong>: {weather.main.pressure} hPa</div>
              <div>👁️ <strong>Visibility</strong>: {formatVisibility(weather.visibility)}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------- Helpers ------------- */

function getWeatherClass(weather) {
  if (!weather || !weather.weather) return "";
  const main = (weather.weather[0].main || "").toLowerCase();

  if (main.includes("cloud")) return "cloudy";
  if (main.includes("rain") || main.includes("drizzle")) return "rainy";
  if (main.includes("snow")) return "snowy";
  if (main.includes("thunder") || main.includes("storm")) return "thunder";
  if (main.includes("mist") || main.includes("fog") || main.includes("haze")) return "misty";
  if (main.includes("clear")) return "sunny";
  return "";
}

function formatVisibility(v) {
  if (v == null) return "-";
  if (v >= 1000) return `${(v / 1000).toFixed(1)} km`;
  return `${v} m`;
}

function capitalize(str = "") {
  return str
    .toString()
    .split(" ")
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join(" ");
}

/* Optional: tweak icon color/contrast by background class */
function getIconFilter(bgClass) {
  // return CSS filter string so icon looks good on bright/dark backgrounds
  switch (bgClass) {
    case "cloudy":
    case "thunder":
      return "drop-shadow(0 2px 6px rgba(0,0,0,0.5))";
    case "rainy":
    case "snowy":
      return "drop-shadow(0 2px 6px rgba(0,0,0,0.35))";
    default:
      return "none";
  }
}
