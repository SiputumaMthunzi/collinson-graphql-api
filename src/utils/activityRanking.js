/**
 * Evaluate and rank activities based on the current weather conditions.
 * This function assigns a score to each activity and sorts them from best to worst.
 */
function evaluateActivitiesBasedOnWeather(weatherData) {
  const temperature = Number(weatherData.temperature || 0);
  const rainfall = Number(weatherData.precipitation || 0);
  const wind = Number(weatherData.windSpeed || 0);
  const snow = Number(weatherData.snowfall || 0);

  const results = [];

  // Scoring for Skiing (best for snow + cold weather)
  let skiScore = 0;
  if (snow > 5) skiScore += 50;
  if (temperature < 2) skiScore += 30;
  results.push({ name: 'Skiing', score: skiScore });

  // Scoring for Surfing (needs warm weather + decent wind + low rain)
  let surfScore = 0;
  if (temperature >= 18) surfScore += 20;
  if (wind >= 6 && wind <= 20) surfScore += 30;
  if (rainfall < 2) surfScore += 10;
  results.push({ name: 'Surfing', score: surfScore });

  // Scoring for Indoor Sightseeing (worst weather → best for indoor)
  let indoorScore = 0;
  if (rainfall > 3) indoorScore += 40;
  if (temperature < 12) indoorScore += 20;
  results.push({ name: 'Indoor sightseeing', score: indoorScore });

  // Scoring for Outdoor Sightseeing (pleasant weather)
  let outdoorScore = 0;
  if (temperature >= 15 && temperature <= 28) outdoorScore += 40;
  if (rainfall < 2) outdoorScore += 30;
  if (wind < 8) outdoorScore += 10;
  results.push({ name: 'Outdoor sightseeing', score: outdoorScore });

  // Sort results from highest score → lowest score
  return results.sort((a, b) => b.score - a.score);
}

module.exports = { evaluateActivitiesBasedOnWeather };
