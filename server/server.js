const express = require("express");
const { ApolloServer } = require("apollo-server-express");
const cors = require("cors");
const axios = require("axios");

async function startServer() {
  const app = express();
  app.use(cors());

  const typeDefs = `
    type User {
      id: ID!
      name: String!
      username: String!
      email: String!
      phone: String!
      website: String
    }

    type Todo {
      id: ID!
      title: String!
      completed: Boolean
      user: User
    }

    type Query {
      getTodos: [Todo]
      getUser(id: ID!): User
    }
  `;

  const resolvers = {
    Todo: {
      user: async (todo) =>
        (
          await axios.get(
            `https://jsonplaceholder.typicode.com/users/${todo.userId}`
          )
        ).data,
    },
    Query: {
      getTodos: async () =>
        (await axios.get("https://jsonplaceholder.typicode.com/todos")).data,
      getUser: async (parent, { id }) =>
        (await axios.get(`https://jsonplaceholder.typicode.com/users/${id}`))
          .data,
    },
  };

  const server = new ApolloServer({ typeDefs, resolvers });

  await server.start();
  server.applyMiddleware({ app });

  app.listen(8000, () =>
    console.log(`🚀 Server ready at http://localhost:8000${server.graphqlPath}`)
  );
}

startServer();
