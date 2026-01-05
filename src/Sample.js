import React, { useEffect, useState } from "react";

function Weather() {
  const [city, setCity] = useState("");
  const [search, setSearch] = useState("");
  const [temp, setTemp] = useState("");

  useEffect(() => {
    if (!search) return;

    fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${search}`)
      .then(res => res.json())
      .then(loc => {
        const { latitude, longitude } = loc.results[0];
        return fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
        );
      })
      .then(res => res.json())
      .then(data => setTemp(data.current_weather.temperature));
  }, [search]);

  return (
    <div>
      <input
        placeholder="Enter city"
        onChange={e => setCity(e.target.value)}
      />
      <button onClick={() => setSearch(city)}>Get Weather</button>

      {temp && <p>Temperature: {temp} °C</p>}
    </div>
  );
}

export default Weather;
