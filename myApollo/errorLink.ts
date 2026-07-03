// src/apollo/errorLink.ts
import { gql } from "@apollo/client";
import { onError } from "@apollo/client/link/error";
import { fromPromise } from "@apollo/client/react";

import { refreshClient } from "./refreshClient";
import { tokenStorage } from "./tokenStorage";

// ─── Token refresh state ──────────────────────

let isRefreshing = false;
let pendingRequests: Array<() => void> = [];

const resolvePendingRequests = () => {
  pendingRequests.forEach((cb) => cb());
  pendingRequests = [];
};

const rejectPendingRequests = () => {
  pendingRequests = [];
};

const REFRESH_TOKEN_MUTATION = gql`
  mutation RefreshToken($refresh: String!) {
    refreshToken(refresh: $refresh) {
      access
    }
  }
`;

// ─── Network error callback ───────────────────
// Set this from your NetworkContext so the errorLink
// can signal a connectivity failure without importing React.

type NetworkErrorCallback = () => void;
let onNetworkError: NetworkErrorCallback | null = null;

export function setNetworkErrorCallback(cb: NetworkErrorCallback) {
  onNetworkError = cb;
}

// ─── Error link ───────────────────────────────

export const errorLink = onError(
  ({ graphQLErrors, networkError, operation, forward }) => {
    // ── Network failure (device offline / server unreachable) ──
    if (networkError) {
      console.warn("[Apollo] Network error:", networkError.message);
      // Signal the NetworkContext so the offline screen appears
      onNetworkError?.();
      return;
    }

    if (!graphQLErrors) return;

    for (const err of graphQLErrors) {
      console.warn(
        `[Apollo] GraphQL error: ${err.message}`,
        `| path: ${err.path?.join(".")}`,
        `| code: ${(err.extensions as any)?.code}`,
      );

      // ── Unauthenticated → attempt token refresh ──
      if (
        err.message === "Authentication required" ||
        (err.extensions as any)?.code === "UNAUTHENTICATED"
      ) {
        return fromPromise(handleTokenRefresh())
          .filter(Boolean)
          .flatMap(() => forward(operation));
      }

      // ── Permission denied — don't retry, surface to UI via error state ──
      if (
        err.message.startsWith("Permission denied") ||
        (err.extensions as any)?.code === "FORBIDDEN"
      ) {
        // Let the component's error boundary / ErrorState handle it
        return;
      }
    }
  },
);

// ─── Token refresh ────────────────────────────

async function handleTokenRefresh(): Promise<boolean> {
  if (isRefreshing) {
    // Queue this operation — it will be resolved when the
    // in-flight refresh completes
    return new Promise((resolve) => {
      pendingRequests.push(() => resolve(true));
    });
  }

  isRefreshing = true;

  try {
    const refreshToken = await tokenStorage.getRefreshToken();

    if (!refreshToken) {
      throw new Error("No refresh token available.");
    }

    const response = await refreshClient.mutate({
      mutation: REFRESH_TOKEN_MUTATION,
      variables: { refresh: refreshToken },
    });

    const newAccess = response.data?.refreshToken?.access;

    if (!newAccess) {
      throw new Error("Refresh response did not include a new access token.");
    }

    await tokenStorage.setTokens(newAccess, refreshToken);
    resolvePendingRequests();

    return true;
  } catch (error) {
    console.error("[Apollo] Token refresh failed:", error);

    rejectPendingRequests();
    await tokenStorage.clearTokens();

    // TODO: dispatch a logout event or navigate to login
    // Example: navigationRef.current?.navigate("/(auth)/login")

    return false;
  } finally {
    isRefreshing = false;
  }
}
