import React from "react";
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  type TouchableOpacityProps,
} from "react-native";
import type { ButtonVariant, ButtonSize } from "@/types";

interface ButtonProps extends TouchableOpacityProps {
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-primary-600 active:bg-primary-700",
  secondary: "bg-slate-200 dark:bg-slate-700 active:bg-slate-300",
  outline: "border border-primary-600 bg-transparent",
  ghost: "bg-transparent",
  danger: "bg-red-500 active:bg-red-600",
};

const textClasses: Record<ButtonVariant, string> = {
  primary: "text-white",
  secondary: "text-slate-800 dark:text-slate-100",
  outline: "text-primary-600",
  ghost: "text-slate-800 dark:text-slate-100",
  danger: "text-white",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-3 py-2",
  md: "px-5 py-3",
  lg: "px-7 py-4",
};

const textSizeClasses: Record<ButtonSize, string> = {
  sm: "text-sm",
  md: "text-base",
  lg: "text-lg",
};

export function Button({
  label,
  variant = "primary",
  size = "md",
  isLoading = false,
  leftIcon,
  rightIcon,
  disabled,
  className,
  ...props
}: ButtonProps) {
  return (
    <TouchableOpacity
      className={`
        flex-row items-center justify-center gap-2 rounded-xl
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${disabled || isLoading ? "opacity-50" : ""}
        ${className ?? ""}
      `}
      disabled={disabled || isLoading}
      activeOpacity={0.8}
      {...props}
    >
      {isLoading ? (
        <ActivityIndicator
          size="small"
          color={variant === "primary" || variant === "danger" ? "#fff" : "#3b82f6"}
        />
      ) : (
        <>
          {leftIcon}
          <Text
            className={`font-semibold ${textClasses[variant]} ${textSizeClasses[size]}`}
          >
            {label}
          </Text>
          {rightIcon}
        </>
      )}
    </TouchableOpacity>
  );
}
