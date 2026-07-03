 // src/utils/tokenStorage.ts

import AsyncStorage from "@react-native-async-storage/async-storage";

const ACCESS_TOKEN_KEY = "access_token";
const REFRESH_TOKEN_KEY = "refresh_token";

export const tokenStorage = {
  // Save tokens
  setTokens: async (access: string, refresh: string) => {
    await AsyncStorage.multiSet([
      [ACCESS_TOKEN_KEY, access],
      [REFRESH_TOKEN_KEY, refresh],
    ]);
  },

  // Get access token
  getAccessToken: async () => {
    return await AsyncStorage.getItem(ACCESS_TOKEN_KEY);
  },

  // Get refresh token
  getRefreshToken: async () => {
    return await AsyncStorage.getItem(REFRESH_TOKEN_KEY);
  },

  // Clear tokens (logout)
  clearTokens: async () => {
    await AsyncStorage.multiRemove([
      ACCESS_TOKEN_KEY,
      REFRESH_TOKEN_KEY,
    ]);
  },
};
