/**
 * Mock data for settings feature development and testing
 */

import type { ColorTheme } from "./settings.types";

export const mockThemes: ColorTheme[] = [
  {
    id: "mock-default",
    name: "Mock Default",
    colors: {
      primary: {
        light: "#3b82f6",
        dark: "#60a5fa",
        textLight: "white",
        textDark: "black",
      },
      sidebar: {
        light: "#f4f4f5",
        dark: "#18181b",
      },
      header: {
        light: "#ffffff",
        dark: "#18181b",
      },
      link: {
        light: "#2563eb",
        dark: "#60a5fa",
      },
    },
  },
  {
    id: "mock-custom",
    name: "Mock Custom Theme",
    colors: {
      primary: {
        light: "#8b5cf6",
        dark: "#a78bfa",
        textLight: "white",
        textDark: "black",
      },
      sidebar: {
        light: "#faf5ff",
        dark: "#2e1065",
      },
      header: {
        light: "#ffffff",
        dark: "#18181b",
      },
      link: {
        light: "#7c3aed",
        dark: "#a78bfa",
      },
    },
  },
];

export const mockCustomTheme: ColorTheme = {
  id: "custom",
  name: "Custom Theme",
  colors: {
    primary: {
      light: "#ec4899",
      dark: "#f472b6",
      textLight: "white",
      textDark: "black",
    },
    sidebar: {
      light: "#fdf2f8",
      dark: "#500724",
    },
    header: {
      light: "#ffffff",
      dark: "#18181b",
    },
    link: {
      light: "#db2777",
      dark: "#f472b6",
    },
  },
};

// Mock color palette for testing color picker
export const mockColorPalette = {
  blue: { light: "#2563eb", dark: "#60a5fa", textLight: "white", textDark: "black" },
  purple: { light: "#9333ea", dark: "#c084fc", textLight: "white", textDark: "black" },
  pink: { light: "#db2777", dark: "#f472b6", textLight: "white", textDark: "black" },
  green: { light: "#16a34a", dark: "#4ade80", textLight: "white", textDark: "black" },
};