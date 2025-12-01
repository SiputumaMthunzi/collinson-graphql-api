/**
 * Entry point for the GraphQL server.
 * Sets up Apollo Server with schema + resolvers.
 */
require('dotenv').config();
const { ApolloServer } = require('apollo-server');
const typeDefs = require('./graphql/schema');
const resolvers = require('./graphql/resolvers');

// Initialze Apollo GraphQL server
const api = new ApolloServer({
  typeDefs,
  resolvers,
  introspection: true,
});

// Start server on port 4000 (or env variable)
const PORT = process.env.PORT || 4000;

api.listen({ port: PORT }).then(({ url }) => {
  console.log(`GraphQL API running at: ${url}`);
});
