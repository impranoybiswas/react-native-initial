import React from "react";
import { View } from "react-native";
import { Screen } from "@/components/layout/Screen";
import { Header } from "@/components/layout/Header";
import { Card, Typography, Badge, Button } from "@/components/ui";
import { useAuthStore } from "@/store/useAuthStore";
import { useTheme } from "@/hooks/useTheme";
import { Moon, Sun } from "lucide-react-native";
import { Colors } from "@/constants/colors";

export default function HomeScreen() {
  const user = useAuthStore((s) => s.user);
  const { isDark, toggleTheme, colors } = useTheme();

  return (
    <Screen scrollable>
      <Header
        title="Home"
        rightElement={
          <Button
            label=""
            variant="ghost"
            size="sm"
            onPress={toggleTheme}
            leftIcon={
              isDark
                ? <Sun size={20} color={colors.text} />
                : <Moon size={20} color={colors.text} />
            }
          />
        }
      />

      <View className="gap-4 py-4">
        <Card>
          <View className="gap-1">
            <Badge label="Starter Kit" variant="info" />
            <Typography variant="h3" className="mt-2">
              Welcome{user?.name ? `, ${user.name}` : ""}! 👋
            </Typography>
            <Typography muted>
              Your React Native boilerplate is ready. Start building!
            </Typography>
          </View>
        </Card>

        <Card variant="bordered">
          <Typography variant="label" className="mb-3">
            Included Features
          </Typography>
          <View className="gap-2">
            {features.map((f) => (
              <View key={f} className="flex-row items-center gap-2">
                <View className="w-1.5 h-1.5 rounded-full bg-primary-500" />
                <Typography variant="bodySmall" muted>{f}</Typography>
              </View>
            ))}
          </View>
        </Card>
      </View>
    </Screen>
  );
}

const features = [
  "Expo Router v4 (File-based routing)",
  "NativeWind v4 (Tailwind CSS)",
  "Zustand (State Management)",
  "Dark / Light Theme",
  "AsyncStorage wrapper",
  "Axios with interceptors",
  "Reusable UI components",
  "TypeScript + Path aliases",
];
