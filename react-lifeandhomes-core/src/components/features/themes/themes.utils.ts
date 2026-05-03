/**
 * Utility functions for theme management
 */

/**
 * Calculates the relative luminance of a hex color
 * Used to determine appropriate text color for contrast
 * @param hexColor - Hex color string (e.g., "#ffffff")
 * @returns Luminance value between 0 and 1
 */
const getLuminance = (hexColor: string) => {
  const hex = hexColor.replace("#", "");
  const r = parseInt(hex.substr(0, 2), 16) / 255;
  const g = parseInt(hex.substr(2, 2), 16) / 255;
  const b = parseInt(hex.substr(4, 2), 16) / 255;
  
  // Apply gamma correction
  const [rs, gs, bs] = [r, g, b].map(c => 
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
  );
  
  // Calculate relative luminance
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
};

export { getLuminance };