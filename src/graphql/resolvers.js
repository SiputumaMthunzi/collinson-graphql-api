const { findCitiesByKeyword } = require('../services/geocodingService');
const { fetchWeatherSummary } = require('../services/weatherService');
const { evaluateActivitiesBasedOnWeather } = require('../utils/activityRanking');

/**
 * Resolver map that matches GraphQL queries to actual JS functions.
 * This is where the logic behind GraphQL fields is implemented.
 */
module.exports = {
  Query: {
    // Handle citySuggestions(query: String!)
    async citySuggestions(_, { query }) {
      return findCitiesByKeyword(query);
    },

    // Handle weather(latitude, longitude)
    async weather(_, { latitude, longitude }) {
      return fetchWeatherSummary(latitude, longitude);
    },

    // Handle activityRank(latitude, longitude)
    async activityRank(_, { latitude, longitude }) {
      const currentWeather = await fetchWeatherSummary(latitude, longitude);
      return evaluateActivitiesBasedOnWeather(currentWeather);
    },
  },
};
