import { ApolloClient, gql } from "@apollo/client";
import { tokenStorage } from "@/myApollo/tokenStorage";
import { resolveRoleRoute } from "@/utils/resolveRoleRoute";

// Login mutation
const LOGIN_MUTATION = gql`
  mutation Login($email: String!, $password: String!) {
    login(email: $email, password: $password) {
      access
      refresh
      userId
    }
  }
`;

// Me query (source of truth for roles)
const ME_QUERY = gql`
  query Me {
    me {
      id
      email
      roles
    }
  }
`;

export const handleLogin = async (
  client: ApolloClient<any>,
  email: string,
  password: string
) => {
  try {
    // 1. Login
    const { data } = await client.mutate({
      mutation: LOGIN_MUTATION,
      variables: { email, password },
    });

    if (!data?.login) {
      throw new Error("Invalid login response");
    }

    const { access, refresh } = data.login;

    // 2. Store tokens
    await tokenStorage.setTokens(access, refresh);

    // 3. Fetch user profile (roles, permissions, etc.)
    const { data: meData } = await client.query({
      query: ME_QUERY,
      fetchPolicy: "network-only",
    });

    const roles = meData?.me?.roles ?? [];

    if (!roles.length) {
      throw new Error("User has no assigned roles");
    }

    // 4. Resolve redirect route
    const redirectRoute = resolveRoleRoute(roles);

    return {
      ...data.login,
      user: meData.me,
      redirectRoute,
    };
  } catch (err) {
    throw err;
  }
};
