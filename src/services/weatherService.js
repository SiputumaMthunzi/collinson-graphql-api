const fetch = require('node-fetch');

/**
 * Get simplified weather information for a given coordinate.
 * This function calls Open-Meteo and aggregates complex hourly data
 * into a more readable summary.
 */
async function fetchWeatherSummary(lat, lon) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&hourly=temperature_2m,precipitation,windgusts_10m,snowfall&timezone=UTC`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Failed to retrieve weather forecast data.');
  }

  const raw = await response.json();

  const temps = raw.hourly?.temperature_2m || [];
  const rain = raw.hourly?.precipitation || [];
  const wind = raw.hourly?.windgusts_10m || [];
  const snow = raw.hourly?.snowfall || [];

  const avg = arr => (arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0);
  const max = arr => (arr.length ? Math.max(...arr) : 0);

  const temperature = avg(temps);
  const precipitation = avg(rain);
  const windSpeed = max(wind);
  const snowfall = avg(snow);

  return {
    temperature,
    precipitation,
    windSpeed,
    snowfall,
    summary: `Avg Temp: ${temperature.toFixed(
      1
    )}°C, Rain: ${precipitation.toFixed(2)}mm, Wind Max: ${windSpeed.toFixed(1)} m/s`,
  };
}

module.exports = { fetchWeatherSummary };
