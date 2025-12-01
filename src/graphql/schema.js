// GraphQL schema definition using Apollo's gql helper.
// Defines object types and the root Query fields.
const { gql } = require('apollo-server');

module.exports = gql`
  # Represents a city returned by the geocoding AP
  type City {
    id: ID!
    name: String!
    country: String
    latitude: Float!
    longitude: Float!
  }

  # Represents  weather stats at a given locaton
  type Weather {
    temperature: Float
    windSpeed: Float
    precipitation: Float
    snowfall: Float
    summary: String
  }

  # Represents a scored activity recommendation
  type ActivityScore {
    name: String!
    score: Int!
  }

  # Root-level entry points for clients
  type Query {
    citySuggestions(query: String!): [City!]!
    weather(latitude: Float!, longitude: Float!): Weather!
    activityRank(latitude: Float!, longitude: Float!): [ActivityScore!]!
  }
`;
