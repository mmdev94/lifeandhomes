import { useState } from "react";
import { useColorTheme } from "@/components/features/themes/themes.hooks";
import { useTheme } from "@/contexts/use-theme";
import { 
  COLOR_PALETTE, 
  SIDEBAR_COLORS,
  HEADER_COLORS
} from "./settings.constants";
import { cx } from "@/components/utils/cx";
import { CheckIcon } from "@heroicons/react/20/solid";

export function CustomColorPicker() {
  const { customTheme, currentTheme, setCustomColor } = useColorTheme();
  const { theme: darkMode } = useTheme();
  const isDark = darkMode === "dark";
  
  const activeTheme = customTheme || currentTheme;
  const [activeSection, setActiveSection] = useState<"primary" | "sidebar" | "header" | "link">("primary");

  const handleColorSelect = (colorSet: { light: string; dark: string }) => {
    setCustomColor(activeSection, colorSet);
  };

  const getActiveColors = () => {
    switch (activeSection) {
      case "primary":
      case "link":
        return Object.entries(COLOR_PALETTE).map(([name, colors]) => ({
          name,
          color: colors[isDark ? "dark" : "light"],
          colorSet: colors,
        }));
      case "sidebar":
        return Object.entries(isDark ? SIDEBAR_COLORS.dark : SIDEBAR_COLORS.light).map(([name, color]) => ({
          name,
          color,
          colorSet: { 
            light: SIDEBAR_COLORS.light[name as keyof typeof SIDEBAR_COLORS.light], 
            dark: SIDEBAR_COLORS.dark[name as keyof typeof SIDEBAR_COLORS.dark] 
          },
        }));
      case "header":
        return Object.entries(isDark ? HEADER_COLORS.dark : HEADER_COLORS.light).map(([name, color]) => ({
          name,
          color,
          colorSet: { 
            light: HEADER_COLORS.light[name as keyof typeof HEADER_COLORS.light], 
            dark: HEADER_COLORS.dark[name as keyof typeof HEADER_COLORS.dark] 
          },
        }));
      default:
        return [];
    }
  };

  const sections = [
    { id: "primary" as const, label: "Primary Button" },
    { id: "sidebar" as const, label: "Sidebar" },
    { id: "header" as const, label: "Header (Optional)" },
    { id: "link" as const, label: "Links" },
  ];

  return (
    <div className="space-y-4">
      {/* Section tabs */}
      <div className="flex flex-wrap gap-2">
        {sections.map((section) => (
          <button
            key={section.id}
            onClick={() => setActiveSection(section.id)}
            className={cx(
              "px-4 py-2 rounded-md text-sm font-medium transition-colors",
              activeSection === section.id
                ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
                : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
            )}
          >
            {section.label}
          </button>
        ))}
      </div>

      {/* Current selection preview */}
      <div className="flex items-center gap-3 p-3 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
        <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Current {sections.find(s => s.id === activeSection)?.label}:
        </span>
        <div className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded border-2 border-zinc-300 dark:border-zinc-600"
            style={{ 
              backgroundColor: activeTheme.colors[activeSection][isDark ? "dark" : "light"] 
            }}
          />
          <span className="text-xs text-zinc-500 dark:text-zinc-400">
            {isDark ? "Dark" : "Light"} mode
          </span>
        </div>
      </div>

      {/* Color grid */}
      <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-7 gap-3">
        {getActiveColors().map(({ name, color, colorSet }) => {
          // For more accurate selection, compare both the color value and ensure it matches the expected colorSet
          const currentColor = activeTheme.colors[activeSection][isDark ? "dark" : "light"];
          const isSelected = currentColor === color && 
            colorSet.light === activeTheme.colors[activeSection].light && 
            colorSet.dark === activeTheme.colors[activeSection].dark;
          
          return (
            <button
              key={name}
              onClick={() => handleColorSelect(colorSet)}
              className={cx(
                "relative w-full aspect-square rounded-lg border-2 transition-all",
                "hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2",
                isSelected
                  ? "border-blue-500 ring-2 ring-blue-500"
                  : "border-zinc-300 dark:border-zinc-600 hover:border-zinc-400 dark:hover:border-zinc-500"
              )}
              style={{ backgroundColor: color }}
              title={name}
            >
              {isSelected && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-6 h-6 rounded-full bg-white/90 dark:bg-black/90 flex items-center justify-center">
                    <CheckIcon className="w-4 h-4 text-zinc-900 dark:text-white" />
                  </div>
                </div>
              )}
            </button>
          );
        })}
      </div>

      <div className="text-xs text-zinc-500 dark:text-zinc-400 space-y-1">
        <p>Colors automatically adjust between light and dark modes for optimal contrast and accessibility.</p>
        {activeSection === "header" && (
          <p className="font-medium">Note: Header defaults to body background color. Custom header colors are optional.</p>
        )}
      </div>
    </div>
  );
}