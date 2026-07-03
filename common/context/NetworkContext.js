// common/context/NetworkContext.tsx
import NetInfo, { NetInfoState } from "@react-native-community/netinfo";
import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

// ─── Types ────────────────────────────────────

type NetworkContextType = {
  isConnected: boolean;
  isInternetReachable: boolean | null;
  connectionType: string | null;
  // Call this to manually re-check (e.g. from a "Try again" button)
  recheckConnection: () => Promise<void>;
};

// ─── Context ──────────────────────────────────

const NetworkContext = createContext<NetworkContextType>({
  isConnected: true,
  isInternetReachable: null,
  connectionType: null,
  recheckConnection: async () => {},
});

// ─── Provider ─────────────────────────────────

export function NetworkProvider({ children }: { children: ReactNode }) {
  const [isConnected, setIsConnected] = useState(true);
  const [isInternetReachable, setIsInternetReachable] = useState<boolean | null>(null);
  const [connectionType, setConnectionType] = useState<string | null>(null);

  const applyState = (state: NetInfoState) => {
    setIsConnected(state.isConnected ?? false);
    setIsInternetReachable(state.isInternetReachable ?? null);
    setConnectionType(state.type ?? null);
  };

  useEffect(() => {
    // Fetch initial state
    NetInfo.fetch().then(applyState);

    // Subscribe to changes
    const unsubscribe = NetInfo.addEventListener(applyState);

    return () => unsubscribe();
  }, []);

  const recheckConnection = useCallback(async () => {
    const state = await NetInfo.fetch();
    applyState(state);
  }, []);

  return (
    <NetworkContext.Provider
      value={{
        isConnected,
        isInternetReachable,
        connectionType,
        recheckConnection,
      }}
    >
      {children}
    </NetworkContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────

export function useNetwork() {
  return useContext(NetworkContext);
}