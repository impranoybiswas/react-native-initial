import React from "react";
import { View, type ViewProps } from "react-native";

interface CardProps extends ViewProps {
  children: React.ReactNode;
  variant?: "default" | "flat" | "bordered";
}

const variantClasses = {
  default: "bg-white dark:bg-slate-800 shadow-sm shadow-slate-200 dark:shadow-slate-900",
  flat: "bg-slate-50 dark:bg-slate-800/60",
  bordered: "bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700",
};

export function Card({ children, variant = "default", className, ...props }: CardProps) {
  return (
    <View
      className={`rounded-2xl p-4 ${variantClasses[variant]} ${className ?? ""}`}
      {...props}
    >
      {children}
    </View>
  );
}
