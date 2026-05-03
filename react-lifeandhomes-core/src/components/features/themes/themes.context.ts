import { createContext } from "react";
import type { ColorThemeContextType } from "@/components/features/settings/settings.types";

const ColorThemeContext = createContext<ColorThemeContextType | undefined>(undefined);

export { ColorThemeContext };