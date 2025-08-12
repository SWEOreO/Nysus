"use server";
// theme.ts
import { cookies } from "next/headers";

export async function getServerTheme() {
  const allCookies = await cookies();

  // Default to light
  const theme = allCookies.get("theme")?.value || "light";
  return theme === "dark" ? "dark" : "light";
}
