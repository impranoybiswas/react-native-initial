import React from "react";
import { View, TouchableOpacity } from "react-native";
import { Screen } from "@/components/layout/Screen";
import { Header } from "@/components/layout/Header";
import { Card, Typography, Divider, Button } from "@/components/ui";
import { Moon, Sun, LogOut, ChevronRight, User } from "lucide-react-native";
import { useTheme } from "@/hooks/useTheme";
import { useAuthStore } from "@/store/useAuthStore";
import { useRouter } from "expo-router";

export default function SettingsScreen() {
  const { isDark, toggleTheme, colors } = useTheme();
  const { user, logout } = useAuthStore();
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.replace("/(auth)/login");
  };

  return (
    <Screen scrollable>
      <Header title="Settings" />
      <View className="gap-4 py-4">

        {/* Profile Card */}
        <Card>
          <View className="flex-row items-center gap-3">
            <View className="w-12 h-12 rounded-full bg-primary-100 dark:bg-primary-900 items-center justify-center">
              <User size={24} color={colors.text} />
            </View>
            <View className="flex-1">
              <Typography variant="label">{user?.name ?? "Guest"}</Typography>
              <Typography variant="caption" muted>{user?.email ?? "Not logged in"}</Typography>
            </View>
          </View>
        </Card>

        {/* Appearance */}
        <Card variant="bordered">
          <Typography variant="label" className="mb-3">Appearance</Typography>
          <TouchableOpacity
            onPress={toggleTheme}
            className="flex-row items-center justify-between py-2"
          >
            <View className="flex-row items-center gap-3">
              {isDark
                ? <Moon size={18} color={colors.text} />
                : <Sun size={18} color={colors.text} />
              }
              <Typography>Dark Mode</Typography>
            </View>
            <View className={`w-10 h-6 rounded-full px-0.5 items-center justify-center flex-row ${isDark ? "bg-primary-600 justify-end" : "bg-slate-200 justify-start"}`}>
              <View className="w-5 h-5 rounded-full bg-white shadow" />
            </View>
          </TouchableOpacity>
        </Card>

        <Divider />

        {/* Logout */}
        <Button
          label="Logout"
          variant="danger"
          onPress={handleLogout}
          leftIcon={<LogOut size={18} color="white" />}
        />
      </View>
    </Screen>
  );
}
