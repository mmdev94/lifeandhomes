import { useContext } from "react";
import { ColorThemeContext } from "./themes.context";

/**
 * Hook to access the color theme context
 * @returns {ColorThemeContextType} Object containing:
 *   - currentTheme: The active color theme
 *   - setTheme: Function to change the theme
 *   - isCustomTheme: Whether using a custom theme
 *   - customTheme: The custom theme object if exists
 *   - setCustomColor: Function to update custom theme colors
 *   - presetThemes: Array of available preset themes
 * @throws {Error} If used outside ColorThemeProvider
 */
function useColorTheme() {
  const context = useContext(ColorThemeContext);
  if (!context) {
    throw new Error("useColorTheme must be used within a ColorThemeProvider");
  }
  return context;
}

export { useColorTheme };