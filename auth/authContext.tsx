import React, { createContext, useContext, useEffect, useState } from "react";
import { gql } from "@apollo/client";
import { useApolloClient } from "@apollo/client/react";
import { useRouter } from "expo-router";
import { tokenStorage } from "@/myApollo/tokenStorage";
import { resolveRoleRoute } from "@/utils/resolveRoleRoute";

const ME_QUERY = gql`
  query Me {
    me {
      id
      email
      roles
    }
  }
`;

type AuthContextType = {
  user: any;
  initializing: boolean;
  isAuthenticated: boolean;
  hasRole: (role: string) => boolean;
  hasAnyRole: (roles: string[]) => boolean;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const client = useApolloClient();

  const router = useRouter();

  const [user, setUser] = useState<any>(null);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    const bootstrap = async () => {
      const token = await tokenStorage.getAccessToken();

      if (!token) {
        setUser(null);
        setInitializing(false);
        return;
      }

      const { data } = await client.query({
        query: ME_QUERY,
        fetchPolicy: "network-only",
      });

      const me = data?.me ?? null;
      setUser(me);
      setInitializing(false);

      // 🚀 AUTO REDIRECT HERE
      if (me?.roles?.length) {
        const route = resolveRoleRoute(me.roles);
        router.replace(route);
      }
    };

    bootstrap();
  }, []);

  const hasRole = (role: string) =>
    user?.roles?.includes(role);

  const hasAnyRole = (roles: string[]) =>
    roles.some((r) => user?.roles?.includes(r));

  return (
    <AuthContext.Provider
      value={{
        user,
        initializing,
        isAuthenticated: !!user,
        hasRole,
        hasAnyRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
};
