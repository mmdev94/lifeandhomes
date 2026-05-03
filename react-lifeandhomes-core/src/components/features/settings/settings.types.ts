/**
 * Type definitions for the settings feature
 */

interface ColorSet {
  light: string;
  dark: string;
  textLight?: string;
  textDark?: string;
}

interface ColorTheme {
  id: string;
  name: string;
  colors: {
    primary: ColorSet;
    sidebar: ColorSet;
    header: ColorSet;
    link: ColorSet;
  };
}

interface ColorThemeContextType {
  currentTheme: ColorTheme;
  setTheme: (theme: ColorTheme) => void;
  isCustomTheme: boolean;
  customTheme: ColorTheme | null;
  setCustomColor: (colorType: keyof ColorTheme['colors'], colorSet: ColorSet) => void;
  presetThemes: ColorTheme[];
}

const COLOR_THEME_STORAGE_KEY = "color-theme";
const CUSTOM_THEME_STORAGE_KEY = "custom-color-theme";

export type {
  ColorSet,
  ColorTheme,
  ColorThemeContextType,
};

export {
  COLOR_THEME_STORAGE_KEY,
  CUSTOM_THEME_STORAGE_KEY,
};