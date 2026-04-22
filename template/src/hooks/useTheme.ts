import { useThemeStore } from "@/store/useThemeStore";
import { Colors } from "@/constants/colors";

export function useTheme() {
  const { theme, toggleTheme, setTheme } = useThemeStore();
  const isDark = theme === "dark";
  const colors = isDark ? Colors.dark : Colors.light;

  return {
    theme,
    isDark,
    colors,
    toggleTheme,
    setTheme,
  };
}
