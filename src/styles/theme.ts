//TODO: this is a samplr filr, integrate with the codebase
export const breakpoints = {
  mobile: "320px",
  tablet: "768px",
  laptop: "1024px",
  desktop: "1440px",
};

export const colors = {
  // Primary colors
  primary: {
    main: "#000000",
    light: "#333333",
    dark: "#000000",
    contrastText: "#FFFFFF",
  },
  // Secondary colors
  secondary: {
    main: "#0066FF",
    light: "#3385FF",
    dark: "#0047B3",
    contrastText: "#FFFFFF",
  },
  // Accent colors
  accent: {
    red: "#FF3B30",
    blue: "#007AFF",
    green: "#34C759",
    yellow: "#FFCC00",
    purple: "#AF52DE",
    electric: "#5856D6",
  },
  // Neutral colors
  neutral: {
    white: "#FFFFFF",
    black: "#000000",
    gray100: "#F5F5F5",
    gray200: "#EEEEEE",
    gray300: "#E0E0E0",
    gray400: "#BDBDBD",
    gray500: "#9E9E9E",
    gray600: "#757575",
    gray700: "#616161",
    gray800: "#424242",
    gray900: "#212121",
  },
  // Utility colors
  utility: {
    success: "#34C759",
    error: "#FF3B30",
    warning: "#FFCC00",
    info: "#007AFF",
  },
  // Overlay colors
  overlay: {
    dark: "rgba(0, 0, 0, 0.5)",
    light: "rgba(255, 255, 255, 0.5)",
    fadedWhite: "rgba(255, 255, 255, 0.1)",
  },
};

export const typography = {
  fonts: {
    body: "Inter, system-ui, sans-serif",
    heading: "Inter, system-ui, sans-serif",
    mono: "JetBrains Mono, monospace",
  },
  fontSizes: {
    xs: "0.75rem", // 12px
    sm: "0.875rem", // 14px
    base: "1rem", // 16px
    lg: "1.125rem", // 18px
    xl: "1.25rem", // 20px
    "2xl": "1.5rem", // 24px
    "3xl": "1.875rem", // 30px
    "4xl": "2.25rem", // 36px
    "5xl": "3rem", // 48px
    "6xl": "4rem", // 64px
  },
  fontWeights: {
    light: 300,
    normal: 400,
    medium: 500,
    semiBold: 600,
    bold: 700,
    extraBold: 800,
  },
  lineHeights: {
    none: 1,
    tight: 1.25,
    snug: 1.375,
    normal: 1.5,
    relaxed: 1.625,
    loose: 2,
  },
};

export const spacing = {
  padding: {
    page: {
      mobile: "16px",
      tablet: "24px",
      desktop: "32px",
    },
    section: {
      mobile: "24px",
      tablet: "48px",
      desktop: "80px",
    },
  },
  borderRadius: {
    sm: "4px",
    md: "8px",
    lg: "12px",
    xl: "16px",
    "2xl": "24px",
    full: "9999px",
  },
};

export const effects = {
  boxShadow: {
    sm: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
    md: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
    lg: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
    xl: "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
  },
  transition: {
    fast: "all 0.2s ease",
    normal: "all 0.3s ease",
    slow: "all 0.5s ease",
  },
};

export const zIndex = {
  hide: -1,
  auto: "auto",
  base: 0,
  docked: 10,
  dropdown: 1000,
  sticky: 1100,
  banner: 1200,
  overlay: 1300,
  modal: 1400,
  popover: 1500,
  toast: 1600,
  tooltip: 1700,
};

const theme = {
  colors,
  typography,
  spacing,
  breakpoints,
  effects,
  zIndex,
};

export type Theme = typeof theme;
export default theme;
