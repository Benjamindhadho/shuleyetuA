import { Stack } from "expo-router";
import { useEffect } from "react";
import * as SplashScreen from "expo-splash-screen";
import { useAuth } from "@/auth/authContext";

SplashScreen.preventAutoHideAsync();

export default function AppLayout() {
  const { initializing, isAuthenticated, hasRole, hasAnyRole } =
    useAuth();

  useEffect(() => {
    if (!initializing) {
      SplashScreen.hideAsync();
    }
  }, [initializing]);

  // 🚫 block ALL rendering until auth is known
  if (initializing) return null;

  return (
    <Stack>
      {/* Public */}
      <Stack.Screen name="login" />
      <Stack.Screen name="register" />

      {/* Auth */}
      <Stack.Protected guard={isAuthenticated} anchor="/(auth)/login">
        <Stack.Screen name="(protected)" />
        <Stack.Screen name="teacher/" />
      </Stack.Protected>

      {/* Roles */}
      <Stack.Protected guard={hasRole("TEACHER")}>
        <Stack.Screen name="teacher/dashboard" />
        <Stack.Screen name="teacher/results" />
      </Stack.Protected>

      <Stack.Protected guard={hasRole("PARENT")}>
        <Stack.Screen name="parent/dashboard" />
      </Stack.Protected>

      <Stack.Protected guard={hasRole("SCHOOL_ADMIN")}>
        <Stack.Screen name="admin/dashboard" />
        <Stack.Screen name="admin/add-parent" />
        <Stack.Screen name="admin/add-teacher" />
      </Stack.Protected>

      <Stack.Protected guard={hasRole("BURSAR")}>
        <Stack.Screen name="bursar/dashboard" />
      </Stack.Protected>

      <Stack.Protected guard={hasRole("SUPER_ADMIN")}>
        <Stack.Screen name="super-admin/dashboard" />
      </Stack.Protected>

      <Stack.Protected
        guard={hasAnyRole(["SUPER_ADMIN", "SCHOOL_ADMIN"])}
      >
        <Stack.Screen name="reports" />
      </Stack.Protected>
    </Stack>
  );
}
