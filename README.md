                                     MTHUNZI SIPUTUMA, SOFTWARE DEVELOPER 


# Collinson GraphQL Weather Activity API

This project is a backend GraphQL API that provides city suggestions, weather forecasts, and ranked activity recommendations based on real-time weather conditions. It integrates with the Open-Meteo API for geolocation and weather data, and applies custom scoring logic to determine which activities are best suited for the current weather.

---

## 🔧 Features

- 🌍 **City Lookup** — Suggest cities  using Open-Meteo’s geocoding API.
- ☀️ **Weather Forecasting** — Retrieve real-time temperature, rainfall, wind, and snowfall data.
- 🏄 **Activity Ranking** — Score and rank activities such as Surfing, Skiing, Indoor Sightseeing, and Outdoor Sightseeing.
- ⚙️ **GraphQL API** — Clean schema with flexible queries.
- 🧱 **Modular Architecture** — Clear separation across schema, resolvers, services, and utilities.

---

## 📁 Project Structure

```
collinson-test/
├─ src/
│  ├─ graphql/      → GraphQL schema and resolvers
│  ├─ services/     → External API integrations
│  ├─ utils/        → Activity scoring logic
│  └─ index.js      → Server entry point
├─ tests/           → Unit tests
├─ package.json
└─ README.md
```

---

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Run the server
```bash
npm start
```

GraphQL Playground will be available at:

```
http://localhost:4000/
```

---

## 🧪 Running Tests

```bash
npm test
```

Tests cover the activity scoring logic. 

---

## 🔍 Example GraphQL Queries

### 📌 City Suggestions
```graphql
query {
  citySuggestions(query: "Cape Town") {
    name
    country
    latitude
    longitude
  }
}
```

### 📌 Weather Forecast
```graphql
query {
  weather(latitude: -33.9249, longitude: 18.4241) {
    temperature
    precipitation
    windSpeed
    snowfall
    summary
  }
}
```

### 📌 Activity Ranking
```graphql
query {
  activityRank(latitude: -33.9249, longitude: 18.4241) {
    name
    score
  }
}
```

---

## 🧠 Technical Decisions

- **GraphQL** was chosen for flexible querying so clients can select exactly the fields they need.  
- A **service layer** handles external API calls to keep resolvers clean.  
- Activity scoring is implemented as a **pure utility function** so it is easy to test and maintain.  
- Weather data is normalized (averages and maxima) to simplify ranking logic.  
- The architecture follows **separation of concerns**, which supports easier scaling and improvements.

---

## 📝 Notes on Implementation

General online documentation and resources were used to validate patterns and naming conventions.  
All coding, decisions, and reasoning were completed manually.


