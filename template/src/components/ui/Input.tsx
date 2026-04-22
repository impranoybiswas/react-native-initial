import React, { useState } from "react";
import { View, TextInput, Text, type TextInputProps } from "react-native";
import { useTheme } from "@/hooks/useTheme";

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export function Input({
  label,
  error,
  hint,
  leftIcon,
  rightIcon,
  ...props
}: InputProps) {
  const [focused, setFocused] = useState(false);
  const { colors, isDark } = useTheme();

  return (
    <View className="gap-1.5 w-full">
      {label && (
        <Text className="text-sm font-medium text-slate-700 dark:text-slate-300">
          {label}
        </Text>
      )}

      <View
        className={`
          flex-row items-center gap-2 rounded-xl px-4 py-3
          border bg-slate-50 dark:bg-slate-800
          ${error
            ? "border-red-500"
            : focused
            ? "border-primary-500"
            : "border-slate-200 dark:border-slate-700"
          }
        `}
      >
        {leftIcon}
        <TextInput
          className="flex-1 text-base text-slate-900 dark:text-slate-100"
          placeholderTextColor={isDark ? "#94a3b8" : "#94a3b8"}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          {...props}
        />
        {rightIcon}
      </View>

      {error && (
        <Text className="text-xs text-red-500">{error}</Text>
      )}
      {hint && !error && (
        <Text className="text-xs text-slate-500 dark:text-slate-400">{hint}</Text>
      )}
    </View>
  );
}
