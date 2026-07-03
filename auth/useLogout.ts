import { useMutation } from "@apollo/client/react";
import { LOGOUT_MUTATION } from "@/graphql/auth/mutations";
import { tokenStorage } from "@/myApollo/tokenStorage";
import { useRouter } from "expo-router";

export const useLogout = () => {
  const [logoutMutation, { loading, error }] = useMutation(
    LOGOUT_MUTATION
  );

  

  const logout = async () => {
    try {
      const refresh = await tokenStorage.getRefreshToken();

      router = useRouter();

      if (refresh) {
        await logoutMutation({
          variables: { refresh },
        });
      }

      // clear local tokens regardless
      await tokenStorage.clearTokens();

      // redirect to login
      router.replace("/login");

      return true;
    } catch (err) {
      // still clear tokens if API fails
      await tokenStorage.clearTokens();
      router.replace("/login");
      return false;
    }
  };

  return {
    logout,
    loading,
    error,
  };
};
