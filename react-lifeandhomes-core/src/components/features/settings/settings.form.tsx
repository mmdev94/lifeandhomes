import { useState, useEffect } from "react";
import { useColorTheme } from "@/components/features/themes/themes.hooks";
import { useTheme } from "@/contexts/use-theme";
import { ThemePreview } from "./settings.theme-preview";
import { CustomColorPicker } from "./settings.color-picker";
import { Button } from "@/components/ui/button";
import { cx } from "@/components/utils/cx";

// Style constants for consistent styling
const settingsStyles = {
  sectionTitle: "text-sm font-medium text-zinc-900 dark:text-white",
  themeButton: {
    base: "relative rounded-lg border-2 p-4 text-left transition-all",
    hover: "hover:shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2",
    active: "border-blue-500 ring-2 ring-blue-500 ring-offset-2",
    inactive: "border-zinc-200 dark:border-zinc-700 hover:border-zinc-300 dark:hover:border-zinc-600"
  },
  customThemeBox: {
    base: "rounded-lg border-2 p-4",
    active: "border-blue-500 ring-2 ring-blue-500 ring-offset-2",
    inactive: "border-zinc-200 dark:border-zinc-700"
  },
  previewBox: "rounded-lg border border-zinc-200 dark:border-zinc-700 overflow-hidden"
};

export function SettingsForm() {
  const { currentTheme, setTheme, presetThemes, isCustomTheme } = useColorTheme();
  const { theme: darkMode } = useTheme();
  const [showCustomizer, setShowCustomizer] = useState(isCustomTheme);
  
  // Update showCustomizer when isCustomTheme changes
  useEffect(() => {
    if (isCustomTheme) {
      setShowCustomizer(true);
    }
  }, [isCustomTheme]);

  const handlePresetSelect = (themeId: string) => {
    const theme = presetThemes.find(t => t.id === themeId);
    if (theme) {
      setTheme(theme);
      setShowCustomizer(false);
    }
  };

  const handleCustomize = () => {
    setShowCustomizer(true);
  };

  return (
    <div className="space-y-6">
      {/* Pre-defined themes */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className={settingsStyles.sectionTitle}>
            Pre-defined Themes
          </h3>
          {currentTheme.id !== "default" && (
            <Button 
              onClick={() => handlePresetSelect("default")} 
              plain
              className="text-sm"
            >
              Reset to Default
            </Button>
          )}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {presetThemes.map((theme) => (
            <button
              key={theme.id}
              onClick={() => handlePresetSelect(theme.id)}
              className={cx(
                settingsStyles.themeButton.base,
                settingsStyles.themeButton.hover,
                currentTheme.id === theme.id && !isCustomTheme
                  ? settingsStyles.themeButton.active
                  : settingsStyles.themeButton.inactive
              )}
            >
              <div className="font-medium text-zinc-900 dark:text-white mb-2">
                {theme.name}
              </div>
              <ThemePreview theme={theme} compact />
            </button>
          ))}
        </div>
      </div>

      {/* Custom theme option */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className={settingsStyles.sectionTitle}>
            Custom Theme
          </h3>
          {!showCustomizer && (
            <Button onClick={handleCustomize} plain>
              Customize Colors
            </Button>
          )}
        </div>
        
        {showCustomizer && (
          <div className={cx(
            settingsStyles.customThemeBox.base,
            isCustomTheme
              ? settingsStyles.customThemeBox.active
              : settingsStyles.customThemeBox.inactive
          )}>
            <CustomColorPicker />
          </div>
        )}
      </div>

      {/* Live preview */}
      <div>
        <h3 className={cx(settingsStyles.sectionTitle, "mb-3")}>
          Preview (Current: {darkMode === "dark" ? "Dark" : "Light"} Mode)
          {isCustomTheme && (
            <span className="ml-2 text-xs font-normal text-zinc-500 dark:text-zinc-400">
              - Using Custom Theme
            </span>
          )}
        </h3>
        <div className={settingsStyles.previewBox}>
          <ThemePreview theme={currentTheme} />
        </div>
      </div>
    </div>
  );
}