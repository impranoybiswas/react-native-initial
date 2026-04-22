import React from "react";
import { View, Text } from "react-native";

interface DividerProps {
  label?: string;
}

export function Divider({ label }: DividerProps) {
  if (!label) {
    return <View className="h-px bg-slate-200 dark:bg-slate-700 my-2" />;
  }

  return (
    <View className="flex-row items-center gap-3 my-2">
      <View className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
      <Text className="text-xs text-slate-400 dark:text-slate-500">{label}</Text>
      <View className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
    </View>
  );
}
