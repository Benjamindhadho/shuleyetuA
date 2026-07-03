// src/apollo/client.ts

import { ApolloClient, InMemoryCache, HttpLink, from } from "@apollo/client";
import fetch from "cross-fetch";

import { authLink } from "./authLink";
import { errorLink } from "./errorLink";

const httpLink = new HttpLink({
  uri: "http://127.0.0.1:8000/graphql/",
  fetch,
});

export const client = new ApolloClient({
  link: from([
    errorLink,
    authLink,
    httpLink,
  ]),
  cache: new InMemoryCache(),
});
