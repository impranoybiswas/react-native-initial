import React from "react";
import { ScrollView, View, type ViewProps } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "@/hooks/useTheme";

interface ScreenProps extends ViewProps {
  children: React.ReactNode;
  scrollable?: boolean;
  padded?: boolean;
}

export function Screen({
  children,
  scrollable = false,
  padded = true,
  className,
  ...props
}: ScreenProps) {
  const { isDark } = useTheme();

  const content = (
    <View
      className={`flex-1 ${padded ? "px-4" : ""} ${className ?? ""}`}
      {...props}
    >
      {children}
    </View>
  );

  return (
    <SafeAreaView
      className={`flex-1 ${isDark ? "bg-slate-900" : "bg-white"}`}
    >
      {scrollable ? (
        <ScrollView
          className="flex-1"
          contentContainerStyle={{ flexGrow: 1 }}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {content}
        </ScrollView>
      ) : (
        content
      )}
    </SafeAreaView>
  );
}
