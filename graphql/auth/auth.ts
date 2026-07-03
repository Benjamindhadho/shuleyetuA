// src/utils/auth.ts

import { ApolloClient, gql } from "@apollo/client";
import { tokenStorage } from "@/myApollo/tokenStorage";

// GraphQL Login mutation
const LOGIN_MUTATION = gql`
  mutation Login($email: String!, $password: String!) {
    tokenAuth(email: $email, password: $password) {
      access
      refresh
      user {
        id
        email
        username
      }
    }
  }
`;

export const handleLogin = async (
  client: ApolloClient<any>,
  email: string,
  password: string
) => {
  try {
    const { data } = await client.mutate({
      mutation: LOGIN_MUTATION,
      variables: { email, password },
    });

    if (!data?.tokenAuth) {
      throw new Error("Invalid login response");
    }

    const { access, refresh } = data.tokenAuth;

    // Save tokens
    await tokenStorage.setTokens(access, refresh);

    return data.tokenAuth.user;
  } catch (err) {
    throw err;
  }
};
