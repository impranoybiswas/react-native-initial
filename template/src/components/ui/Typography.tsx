import React from "react";
import { Text, type TextProps } from "react-native";

type TypographyVariant =
  | "h1" | "h2" | "h3" | "h4"
  | "body" | "bodySmall"
  | "caption" | "label";

interface TypographyProps extends TextProps {
  variant?: TypographyVariant;
  muted?: boolean;
  children: React.ReactNode;
}

const variantClasses: Record<TypographyVariant, string> = {
  h1: "text-4xl font-bold",
  h2: "text-3xl font-bold",
  h3: "text-2xl font-semibold",
  h4: "text-xl font-semibold",
  body: "text-base font-normal",
  bodySmall: "text-sm font-normal",
  caption: "text-xs font-normal",
  label: "text-sm font-medium",
};

export function Typography({
  variant = "body",
  muted = false,
  className,
  children,
  ...props
}: TypographyProps) {
  return (
    <Text
      className={`
        ${variantClasses[variant]}
        ${muted
          ? "text-slate-500 dark:text-slate-400"
          : "text-slate-900 dark:text-slate-100"
        }
        ${className ?? ""}
      `}
      {...props}
    >
      {children}
    </Text>
  );
}
