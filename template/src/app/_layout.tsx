import "../globals.css";
import React, { useEffect } from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import * as SplashScreen from "expo-splash-screen";
import { useThemeStore } from "@/store/useThemeStore";
import { useAuthStore } from "@/store/useAuthStore";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const loadTheme = useThemeStore((s) => s.loadTheme);
  const loadAuth = useAuthStore((s) => s.loadAuth);
  const theme = useThemeStore((s) => s.theme);

  useEffect(() => {
    async function prepare() {
      await Promise.all([loadTheme(), loadAuth()]);
      await SplashScreen.hideAsync();
    }
    prepare();
  }, []);

  return (
    <>
      <StatusBar style={theme === "dark" ? "light" : "dark"} />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="(auth)" />
      </Stack>
    </>
  );
}
