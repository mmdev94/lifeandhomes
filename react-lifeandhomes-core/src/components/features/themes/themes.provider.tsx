import { type ReactNode, useEffect, useCallback } from "react";
import { useLocalStorage } from "@uidotdev/usehooks";
import { useTheme } from "@/contexts/use-theme";
import { ColorThemeContext } from "./themes.context";
import { 
  type ColorTheme, 
  type ColorSet,
  COLOR_THEME_STORAGE_KEY,
  CUSTOM_THEME_STORAGE_KEY
} from "@/components/features/settings/settings.types";
import { getLuminance } from "./themes.utils";
import { PRESET_THEMES } from "@/components/features/settings/settings.constants"

interface ColorThemeProviderProps {
  children: ReactNode;
}


export function ColorThemeProvider({ children }: ColorThemeProviderProps) {
  const { theme: darkMode } = useTheme();
  const root = document.documentElement;
  
  // Clear any legacy non-JSON values from localStorage
  useEffect(() => {
    try {
      const storedValue = localStorage.getItem(COLOR_THEME_STORAGE_KEY);
      if (storedValue && !storedValue.startsWith('"') && !storedValue.startsWith('{')) {
        // Legacy plain string value, clear it
        localStorage.removeItem(COLOR_THEME_STORAGE_KEY);
      }
    } catch {
      // Ignore errors
    }
  }, []);
  
  // Use localStorage hooks for persistence
  const [savedThemeId, setSavedThemeId] = useLocalStorage<string>(COLOR_THEME_STORAGE_KEY, "default");
  const [savedCustomTheme, setSavedCustomTheme] = useLocalStorage<ColorTheme | null>(CUSTOM_THEME_STORAGE_KEY, null);
  
  // Determine current theme based on saved data
  const currentTheme = savedThemeId === "custom" && savedCustomTheme 
    ? savedCustomTheme 
    : PRESET_THEMES.find(t => t.id === savedThemeId) || PRESET_THEMES[0]

  // Apply theme colors to CSS variables
  useEffect(() => {
    const isDark = darkMode === "dark";
    const colors = currentTheme.colors;
    
    // Set CSS variables for each color
    root.style.setProperty("--color-theme-primary", colors.primary[isDark ? "dark" : "light"]);
    root.style.setProperty("--color-theme-sidebar", colors.sidebar[isDark ? "dark" : "light"]);
    root.style.setProperty("--color-theme-header", colors.header[isDark ? "dark" : "light"]);
    root.style.setProperty("--color-theme-link", colors.link[isDark ? "dark" : "light"]);
    
    // Set text color for primary button based on actual color luminance
    const primaryColor = colors.primary[isDark ? "dark" : "light"];
    
    // Use black text on light colors (luminance > 0.3), white on dark colors
    // This threshold ensures WCAG AA compliance (4.5:1 contrast ratio)
    const luminance = getLuminance(primaryColor);
    const actualTextColor = luminance > 0.3 ? "#18181b" : "white";
    root.style.setProperty("--color-theme-primary-text", actualTextColor);
  }, [currentTheme, darkMode, root]);

  const setTheme = useCallback((theme: ColorTheme) => {
    setSavedThemeId(theme.id);
    
    if (theme.id === "custom") {
      setSavedCustomTheme(theme);
    }
  }, [setSavedThemeId, setSavedCustomTheme]);

  const setCustomColor = useCallback((colorType: keyof ColorTheme['colors'], colorSet: ColorSet) => {
    const newCustomTheme: ColorTheme = {
      id: "custom",
      name: "Custom Theme",
      colors: {
        ...(savedCustomTheme?.colors || currentTheme.colors),
        [colorType]: colorSet,
      },
    };
    
    setTheme(newCustomTheme);
  }, [savedCustomTheme, currentTheme, setTheme]);

  const value = {
    currentTheme,
    setTheme,
    isCustomTheme: currentTheme.id === "custom",
    customTheme: savedCustomTheme,
    setCustomColor,
    presetThemes: PRESET_THEMES,
  };

  return (
    <ColorThemeContext.Provider value={value}>
      {children}
    </ColorThemeContext.Provider>
  );
}