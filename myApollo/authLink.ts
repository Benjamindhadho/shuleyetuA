// src/apollo/authLink.ts

import { setContext } from "@apollo/client/link/context";
import { tokenStorage } from "./tokenStorage";

export const authLink = setContext(async (_, { headers }) => {
  const token = await tokenStorage.getAccessToken();

  return {
    headers: {
      ...headers,
      authorization: token ? `Bearer ${token}` : "",
    },
  };
});
