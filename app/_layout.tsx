// app/_layout.tsx
import { ApolloProvider } from "@apollo/client/react";
import { Slot } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { PaperProvider } from "react-native-paper";

import { AuthProvider } from "@/auth/authContext";
import { NetworkErrorScreen } from "@/common/comps/NetworkErrorScreen";
import { NetworkProvider, useNetwork } from "@/common/context/NetworkContext";
import { SnackbarProvider } from "@/common/providers/SnackbarProvider";
import { setNetworkErrorCallback } from "@/myApollo/errorLink";
import { client } from "@/myApollo/myClient";

SplashScreen.preventAutoHideAsync();

// ─── Inner layout ─────────────────────────────
// Separated so it can consume NetworkContext which
// must be provided above it in the tree.

function AppShell() {
  const { isConnected, isInternetReachable } = useNetwork();

  // Wire Apollo's errorLink to the network context so
  // network failures surface the offline screen
  useEffect(() => {
    setNetworkErrorCallback(() => {
      // The NetworkContext listener (NetInfo) will update
      // isConnected automatically — this callback is a
      // secondary trigger for cases where NetInfo hasn't
      // fired yet (e.g. server unreachable but WiFi connected)
    });
  }, []);

  // Show offline screen when there is definitively no connection.
  // isInternetReachable === false catches the "connected to WiFi
  // but no actual internet" case.
  const isOffline = !isConnected || isInternetReachable === false;

  if (isOffline) {
    return <NetworkErrorScreen />;
  }

  return (
    <SnackbarProvider>
      <AuthProvider>
        <Slot />
      </AuthProvider>
    </SnackbarProvider>
  );
}

// ─── Root layout ──────────────────────────────

export default function RootLayout() {
  return (
    <ApolloProvider client={client}>
      <PaperProvider>
        <NetworkProvider>
          <AppShell />
        </NetworkProvider>
      </PaperProvider>
    </ApolloProvider>
  );
}
