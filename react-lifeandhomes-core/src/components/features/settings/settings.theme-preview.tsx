import { type ColorTheme } from "./settings.types";
import { useTheme } from "@/contexts/use-theme";
import { cx } from "@/components/utils/cx";

interface ThemePreviewProps {
  theme: ColorTheme;
  compact?: boolean;
}

export function ThemePreview({ theme, compact = false }: ThemePreviewProps) {
  const { theme: darkMode } = useTheme();
  const isDark = darkMode === "dark";
  const colors = theme.colors;
  
  // Calculate appropriate text color based on background luminance
  const getButtonTextColor = (bgColor: string) => {
    const hex = bgColor.replace("#", "");
    const r = parseInt(hex.substr(0, 2), 16) / 255;
    const g = parseInt(hex.substr(2, 2), 16) / 255;
    const b = parseInt(hex.substr(4, 2), 16) / 255;
    
    // Apply gamma correction
    const [rs, gs, bs] = [r, g, b].map(c => 
      c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
    );
    
    // Calculate relative luminance
    const luminance = 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
    
    // Use black text on light colors, white on dark
    return luminance > 0.3 ? "#18181b" : "white";
  };

  if (compact) {
    // Compact preview for theme grid
    return (
      <div className="flex gap-2">
        <div
          className="w-8 h-8 rounded"
          style={{ backgroundColor: colors.primary[isDark ? "dark" : "light"] }}
        />
        <div
          className="w-8 h-8 rounded"
          style={{ backgroundColor: colors.sidebar[isDark ? "dark" : "light"] }}
        />
        <div
          className="w-8 h-8 rounded"
          style={{ backgroundColor: colors.header[isDark ? "dark" : "light"] }}
        />
        <div
          className="w-8 h-8 rounded"
          style={{ backgroundColor: colors.link[isDark ? "dark" : "light"] }}
        />
      </div>
    );
  }

  // Full preview
  return (
    <div className="bg-white dark:bg-zinc-900">
      {/* Header */}
      <div
        className="h-16 px-4 flex items-center border-b"
        style={{ 
          backgroundColor: colors.header[isDark ? "dark" : "light"],
          borderColor: isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"
        }}
      >
        <div className="flex items-center gap-4">
          <div className={cx("font-semibold", isDark ? "text-white" : "text-zinc-900")}>
            Header
          </div>
          <a
            href="#"
            className="text-sm hover:underline"
            style={{ color: colors.link[isDark ? "dark" : "light"] }}
          >
            Sample Link
          </a>
        </div>
      </div>

      <div className="flex h-48">
        {/* Sidebar */}
        <div
          className="w-56 p-4 border-r"
          style={{ 
            backgroundColor: colors.sidebar[isDark ? "dark" : "light"],
            borderColor: isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"
          }}
        >
          <div className={cx("space-y-2", isDark ? "text-white" : "text-zinc-900")}>
            <div className="font-medium mb-4">Sidebar</div>
            <div className="text-sm opacity-75">Menu Item 1</div>
            <div className="text-sm opacity-75">Menu Item 2</div>
            <div className="text-sm opacity-75">Menu Item 3</div>
          </div>
        </div>

        {/* Main content */}
        <div className="flex-1 p-6">
          <h2 className={cx("text-lg font-semibold mb-4", isDark ? "text-white" : "text-zinc-900")}>
            Content Area
          </h2>
          <p className={cx("text-sm mb-4", isDark ? "text-zinc-300" : "text-zinc-600")}>
            This is a preview of how your theme will look.
          </p>
          <button
            className="px-4 py-2 rounded font-medium"
            style={{ 
              backgroundColor: colors.primary[isDark ? "dark" : "light"],
              color: getButtonTextColor(colors.primary[isDark ? "dark" : "light"])
            }}
          >
            Primary Button
          </button>
        </div>
      </div>
    </div>
  );
}