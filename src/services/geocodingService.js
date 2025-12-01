const fetch = require('node-fetch');

/**
 * Fetch a list of city suggestions based on a partial user input.
 * Uses the Open-Meteo Geocoding API to search for matching cities.
 */
async function findCitiesByKeyword(searchText, limit = 10) {
  if (!searchText) return [];

  const endpoint = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
    searchText
  )}&count=${limit}`;

  const response = await fetch(endpoint);
  if (!response.ok) {
    throw new Error('Failed to fetch city suggestions from geocoding service.');
  }

  const data = await response.json();
  if (!data.results) return [];

  // Normalize API response to your City GraphQL type
  return data.results.map(item => ({
    id: `${item.latitude}_${item.longitude}_${item.name}`,
    name: item.name,
    country: item.country,
    latitude: item.latitude,
    longitude: item.longitude,
  }));
}

module.exports = { findCitiesByKeyword };
