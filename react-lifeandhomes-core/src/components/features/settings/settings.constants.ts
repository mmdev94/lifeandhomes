import type { ColorTheme } from "./settings.types";

// Pre-defined color themes with modern, accessible colors
// Each color has light and dark mode variants that meet WCAG AA contrast requirements
export const PRESET_THEMES: ColorTheme[] = [
  {
    id: "default",
    name: "Default",
    colors: {
      primary: {
        light: "#3b82f6", // blue-500
        dark: "#60a5fa", // blue-400
        textLight: "white",
        textDark: "black", // black text on light blue-400 for contrast
      },
      sidebar: {
        light: "#f4f4f5", // zinc-100
        dark: "#18181b", // zinc-900
      },
      header: {
        light: "#ffffff", // white (matches body)
        dark: "#18181b", // zinc-900 (matches body)
      },
      link: {
        light: "#2563eb", // blue-600
        dark: "#60a5fa", // blue-400
      },
    },
  },
  {
    id: "ocean",
    name: "Ocean",
    colors: {
      primary: {
        light: "#0891b2", // cyan-600
        dark: "#22d3ee", // cyan-400
        textLight: "white",
        textDark: "black", // black text on cyan-400
      },
      sidebar: {
        light: "#ecfeff", // cyan-50
        dark: "#083344", // cyan-950
      },
      header: {
        light: "#ffffff", // white (matches body)
        dark: "#18181b", // zinc-900 (matches body)
      },
      link: {
        light: "#0e7490", // cyan-700
        dark: "#22d3ee", // cyan-400
      },
    },
  },
  {
    id: "forest",
    name: "Forest",
    colors: {
      primary: {
        light: "#059669", // emerald-600
        dark: "#34d399", // emerald-400
        textLight: "white",
        textDark: "black", // black text on emerald-400
      },
      sidebar: {
        light: "#ecfdf5", // emerald-50
        dark: "#064e3b", // emerald-950
      },
      header: {
        light: "#ffffff", // white (matches body)
        dark: "#18181b", // zinc-900 (matches body)
      },
      link: {
        light: "#047857", // emerald-700
        dark: "#34d399", // emerald-400
      },
    },
  },
  {
    id: "sunset",
    name: "Sunset",
    colors: {
      primary: {
        light: "#ea580c", // orange-600
        dark: "#fb923c", // orange-400
      },
      sidebar: {
        light: "#fff7ed", // orange-50
        dark: "#431407", // orange-950
      },
      header: {
        light: "#ffffff", // white (matches body)
        dark: "#18181b", // zinc-900 (matches body)
      },
      link: {
        light: "#dc2626", // red-600
        dark: "#f87171", // red-400
      },
    },
  },
  {
    id: "midnight",
    name: "Midnight",
    colors: {
      primary: {
        light: "#7c3aed", // violet-600
        dark: "#a78bfa", // violet-400
        textLight: "white",
        textDark: "black", // black text on violet-400
      },
      sidebar: {
        light: "#f5f3ff", // violet-50
        dark: "#2e1065", // violet-950
      },
      header: {
        light: "#ffffff", // white (matches body)
        dark: "#18181b", // zinc-900 (matches body)
      },
      link: {
        light: "#6d28d9", // violet-700
        dark: "#a78bfa", // violet-400
      },
    },
  },
  {
    id: "neutral",
    name: "Neutral",
    colors: {
      primary: {
        light: "#52525b", // zinc-600
        dark: "#a1a1aa", // zinc-400
        textLight: "white",
        textDark: "black", // black text on zinc-400
      },
      sidebar: {
        light: "#fafafa", // zinc-50
        dark: "#18181b", // zinc-900
      },
      header: {
        light: "#ffffff", // white (matches body)
        dark: "#18181b", // zinc-900 (matches body)
      },
      link: {
        light: "#3f3f46", // zinc-700
        dark: "#d4d4d8", // zinc-300
      },
    },
  },
  {
    id: "coral",
    name: "Coral Reef",
    colors: {
      primary: {
        light: "#06b6d4", // cyan-500
        dark: "#22d3ee", // cyan-400
        textLight: "white",
        textDark: "black", // black text on cyan-400
      },
      sidebar: {
        light: "#fff1f2", // rose-50
        dark: "#4c0519", // rose-950
      },
      header: {
        light: "#ffffff", // white (matches body)
        dark: "#18181b", // zinc-900 (matches body)
      },
      link: {
        light: "#e11d48", // rose-600
        dark: "#fda4af", // rose-300
      },
    },
  },
  {
    id: "autumn",
    name: "Autumn",
    colors: {
      primary: {
        light: "#ea580c", // orange-600
        dark: "#fb923c", // orange-400
        textLight: "white",
        textDark: "black",
      },
      sidebar: {
        light: "#fffbeb", // amber-50
        dark: "#451a03", // amber-950
      },
      header: {
        light: "#ffffff", // white (matches body)
        dark: "#18181b", // zinc-900 (matches body)
      },
      link: {
        light: "#d97706", // amber-600
        dark: "#fbbf24", // amber-400
      },
    },
  },
  {
    id: "lavender",
    name: "Lavender",
    colors: {
      primary: {
        light: "#9333ea", // purple-600
        dark: "#c084fc", // purple-400
        textLight: "white",
        textDark: "black", // black text on purple-400
      },
      sidebar: {
        light: "#fdf2f8", // pink-50
        dark: "#500724", // pink-950
      },
      header: {
        light: "#ffffff", // white (matches body)
        dark: "#18181b", // zinc-900 (matches body)
      },
      link: {
        light: "#db2777", // pink-600
        dark: "#f472b6", // pink-400
      },
    },
  },
  {
    id: "corporate",
    name: "Corporate",
    colors: {
      primary: {
        light: "#1e40af", // blue-800
        dark: "#60a5fa", // blue-400
        textLight: "white",
        textDark: "black", // black text on blue-400
      },
      sidebar: {
        light: "#f8fafc", // slate-50
        dark: "#020617", // slate-950
      },
      header: {
        light: "#ffffff", // white (matches body)
        dark: "#18181b", // zinc-900 (matches body)
      },
      link: {
        light: "#1e3a8a", // blue-900
        dark: "#93c5fd", // blue-300
      },
    },
  },
  {
    id: "earth",
    name: "Earth",
    colors: {
      primary: {
        light: "#16a34a", // green-600
        dark: "#4ade80", // green-400
        textLight: "white",
        textDark: "black", // black text on green-400
      },
      sidebar: {
        light: "#f5f5f4", // stone-100
        dark: "#1c1917", // stone-900
      },
      header: {
        light: "#ffffff", // white (matches body)
        dark: "#18181b", // zinc-900 (matches body)
      },
      link: {
        light: "#92400e", // amber-800
        dark: "#fde047", // yellow-300
      },
    },
  },
  {
    id: "neon",
    name: "Neon",
    colors: {
      primary: {
        light: "#a21caf", // fuchsia-700
        dark: "#e879f9", // fuchsia-400
        textLight: "white",
        textDark: "black", // black text on fuchsia-400
      },
      sidebar: {
        light: "#fafafa", // neutral-50
        dark: "#0a0a0a", // neutral-950
      },
      header: {
        light: "#ffffff", // white (matches body)
        dark: "#18181b", // zinc-900 (matches body)
      },
      link: {
        light: "#0ea5e9", // sky-500
        dark: "#38bdf8", // sky-400
      },
    },
  },
];

// Color palette options for custom theme builder
// Each option includes accessible light/dark variants with proper contrast
export const COLOR_PALETTE = {
  blue: { light: "#2563eb", dark: "#60a5fa", textLight: "white", textDark: "black" }, // blue-600 for better contrast
  cyan: { light: "#0891b2", dark: "#22d3ee", textLight: "white", textDark: "black" },
  emerald: { light: "#059669", dark: "#34d399", textLight: "white", textDark: "black" },
  green: { light: "#16a34a", dark: "#4ade80", textLight: "white", textDark: "black" },
  orange: { light: "#ea580c", dark: "#fb923c", textLight: "white", textDark: "black" }, // orange-600 works with white
  red: { light: "#dc2626", dark: "#f87171", textLight: "white", textDark: "black" },
  violet: { light: "#7c3aed", dark: "#a78bfa", textLight: "white", textDark: "black" },
  purple: { light: "#9333ea", dark: "#c084fc", textLight: "white", textDark: "black" },
  pink: { light: "#db2777", dark: "#f472b6", textLight: "white", textDark: "black" },
  amber: { light: "#d97706", dark: "#fbbf24", textLight: "white", textDark: "black" }, // amber-600 for contrast
  teal: { light: "#0d9488", dark: "#2dd4bf", textLight: "white", textDark: "black" },
  indigo: { light: "#4f46e5", dark: "#818cf8", textLight: "white", textDark: "black" },
  gray: { light: "#52525b", dark: "#a1a1aa", textLight: "white", textDark: "black" },
  slate: { light: "#475569", dark: "#94a3b8", textLight: "white", textDark: "black" },
  // Additional accessible colors
  rose: { light: "#e11d48", dark: "#fda4af", textLight: "white", textDark: "black" }, // rose-600
  lime: { light: "#65a30d", dark: "#bef264", textLight: "white", textDark: "black" }, // lime-600
  sky: { light: "#0284c7", dark: "#7dd3fc", textLight: "white", textDark: "black" }, // sky-600
} as const;

// Sidebar color options - expanded palette
export const SIDEBAR_COLORS = {
  light: {
    // Neutral tones
    zinc: "#f4f4f5",      // zinc-100
    slate: "#f1f5f9",     // slate-100
    gray: "#f3f4f6",      // gray-100
    stone: "#f5f5f4",     // stone-100
    neutral: "#fafafa",   // neutral-50
    white: "#ffffff",
    
    // Cool tones
    blue: "#eff6ff",      // blue-50
    indigo: "#eef2ff",    // indigo-50
    violet: "#f5f3ff",    // violet-50
    purple: "#faf5ff",    // purple-50
    cyan: "#ecfeff",      // cyan-50
    teal: "#f0fdfa",      // teal-50
    sky: "#f0f9ff",       // sky-50
    
    // Warm tones
    emerald: "#ecfdf5",   // emerald-50
    green: "#f0fdf4",     // green-50
    lime: "#f7fee7",      // lime-50
    amber: "#fffbeb",     // amber-50
    orange: "#fff7ed",    // orange-50
    rose: "#fff1f2",      // rose-50
    pink: "#fdf2f8",      // pink-50
  },
  dark: {
    // Neutral tones
    zinc: "#18181b",      // zinc-900
    slate: "#0f172a",     // slate-900
    gray: "#111827",      // gray-900
    stone: "#1c1917",     // stone-900
    neutral: "#171717",   // neutral-900
    black: "#000000",
    
    // Cool tones
    blue: "#172554",      // blue-950
    indigo: "#1e1b4b",    // indigo-950
    violet: "#2e1065",    // violet-950
    purple: "#3b0764",    // purple-950
    cyan: "#083344",      // cyan-950
    teal: "#042f2e",      // teal-950
    sky: "#082f49",       // sky-950
    
    // Warm tones
    emerald: "#064e3b",   // emerald-950
    green: "#052e16",     // green-950
    lime: "#1a2e05",      // lime-950
    amber: "#451a03",     // amber-950
    orange: "#431407",    // orange-950
    rose: "#4c0519",      // rose-950
    pink: "#500724",      // pink-950
  },
} as const;

// Header color options - expanded palette
export const HEADER_COLORS = {
  light: {
    // Defaults
    body: "#ffffff",      // Default - matches body
    white: "#ffffff",
    
    // Neutral tones
    zinc: "#fafafa",      // zinc-50
    slate: "#f8fafc",     // slate-50
    gray: "#f9fafb",      // gray-50
    stone: "#fafaf9",     // stone-50
    neutral: "#fafafa",   // neutral-50
    
    // Cool tones
    blue: "#eff6ff",      // blue-50
    indigo: "#eef2ff",    // indigo-50
    violet: "#faf5ff",    // violet-50
    purple: "#faf5ff",    // purple-50
    cyan: "#f0fdfa",      // cyan-50
    teal: "#f0fdfa",      // teal-50
    sky: "#f0f9ff",       // sky-50
    
    // Warm tones
    emerald: "#f0fdf4",   // emerald-50
    green: "#f0fdf4",     // green-50
    amber: "#fffbeb",     // amber-50
    orange: "#fff7ed",    // orange-50
    rose: "#fff1f2",      // rose-50
    pink: "#fdf2f8",      // pink-50
  },
  dark: {
    // Defaults
    body: "#18181b",      // Default - matches body
    black: "#000000",
    
    // Neutral tones
    zinc: "#09090b",      // zinc-950
    slate: "#020617",     // slate-950
    gray: "#030712",      // gray-950
    stone: "#0c0a09",     // stone-950
    neutral: "#0a0a0a",   // neutral-950
    
    // Cool tones
    blue: "#172554",      // blue-950
    indigo: "#1e1b4b",    // indigo-950
    violet: "#2e1065",    // violet-950
    purple: "#3b0764",    // purple-950
    cyan: "#083344",      // cyan-950
    teal: "#042f2e",      // teal-950
    sky: "#082f49",       // sky-950
    
    // Warm tones
    emerald: "#022c22",   // emerald-950
    green: "#052e16",     // green-950
    amber: "#451a03",     // amber-950
    orange: "#431407",    // orange-950
    rose: "#4c0519",      // rose-950
    pink: "#500724",      // pink-950
  },
} as const;