import { useState, useEffect } from "react";

const cities = {
  Dubai: { lat: 25.2, lon: 55.27 },
  Amman: { lat: 31.95, lon: 35.93 },
  Riyadh: { lat: 24.71, lon: 46.68 },
};

export default function WeatherApp() {
  const [city, setCity] = useState("Dubai");
  const [temp, setTemp] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;
    setTemp(null);
    setError("");

    async function loadWeather() {
      try {
        const { lat, lon } = cities[city];
        const res = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m`
        );
        if (!res.ok) throw new Error("Request failed");
        const data = await res.json();
        if (!ignore) setTemp(data.current.temperature_2m);
      } catch {
        if (!ignore) setError("Could not load the weather. Please try again.");
      }
    }
    loadWeather();

    return () => {
      ignore = true;
    };
  }, [city]);

  return (
    <section>
      <h2>Weather in {city}</h2>
      <select value={city} onChange={(e) => setCity(e.target.value)}>
        {Object.keys(cities).map((name) => (
          <option key={name}>{name}</option>
        ))}
      </select>
      {error ? <p>{error}</p> : temp === null ? <p>Loading...</p> : <p>{temp}°C</p>}
    </section>
  );
}