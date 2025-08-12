export * from "./boardApi";
export * from "./imageUtils";
export * from "./theme";
export * from "./utils";

export const isValidUrl = (url: string): boolean => {
  try {
    new URL(url);
    return true;
  } catch (err) {
    return false;
  }
};
