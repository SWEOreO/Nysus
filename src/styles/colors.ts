import { convertToRGBA } from "@/utils";

// Base colors
const baseColors = {
  blue: "#438EFE",
  blue2: "#0070F3",
  black: "#001016",
  green: "#32D583",
  red: "#FF345E",
  red2: "#f20044",
  orange: "#ff7830",
  yellow: "#f5f11f",
  purple: "#6100FF",
  electric: "#435BFE",
  white: "#FFFFFF",
  offWhite: "#E7E7E7",
};

// Dark mode grays
const darkGrays = {
  appBlack: "#0D0F11",
  appLightBlack: "#1a1d20",
  darkGrey: "#191B1D",
  darkGrey100: "#252729",
  darkGrey200: "#313335",
  darkGrey300: "#3D3F41",
  darkGrey500: "#4A4C4E",
  darkGrey400: "#3D3F41",
  darkGrey600: "#4A4C4E",
  darkGrey700: "#868788",
  offBlack: "#19191c",
};

// Light mode grays
const lightGrays = {
  lightGrey100: "rgb(179 177 177)",
  lightGrey2: "#CFCFCF",
  lightGrey600: "#6E6F70",
  lightGrey700: "#b1b1b1",
  lightGrey800: "#9E9FA0",
  appGreyText: "#868788",
  appBlackText: "#1D2939",
};

// Transparent colors
const transparentColors = {
  transBlackText: convertToRGBA(baseColors.black, 0.38),
  transBlack: "rgba(0,0,0,0.86)",
  transGreen: convertToRGBA(baseColors.green, 0.13),
  transRed: convertToRGBA(baseColors.red, 0.13),
  transOrange: convertToRGBA(baseColors.orange, 0.08),
  transBlue: "rgba(67, 142, 254, 0.09)",
  transWhite: "rgba(255, 255, 255, 0.25)",
  fadedWhite: "rgb(255 255 255 / 13%)",
  nysusTransWhite: "#ffffff1a",
  transGray: "rgba(0, 0, 0, 0.05)",
  appTransGrey: "rgba(34, 34, 34, 0.64)",
  fadedGrey: "#0000000a",
  fadedBg: "rgb(0 0 0 / 74%)",
  appDarkInputBg: "rgb(255 255 255 / 16%)",
};

// Special effects
const effects = {
  darken: "linear-gradient(8deg, rgb(0 0 0 / 95%), #00000057 75%)",
  commentsBlue: "rgba(5, 18, 39, 0.01)",
};

// Export all color groups
export const colors = {
  ...baseColors,
  ...darkGrays,
  ...lightGrays,
  ...transparentColors,
  ...effects,
  
  // Legacy colors kept for backward compatibility
  labelBlack: convertToRGBA(baseColors.black, 0.78),
  darkBlue: "#0a0e13",
};

// Type definitions for better TypeScript support
export type ColorName = keyof typeof colors;

