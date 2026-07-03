// src/apollo/refreshClient.ts

import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client";

export const refreshClient = new ApolloClient({
  link: new HttpLink({
    uri: "http://127.0.0.1:8000/graphql/",
  }),
  cache: new InMemoryCache(),
});
