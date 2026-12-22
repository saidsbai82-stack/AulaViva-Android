import { Capacitor } from "@capacitor/core";

const RENDER_API_ORIGIN = "https://aulaviva.onrender.com";

export function apiUrl(path: string): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return Capacitor.isNativePlatform()
    ? `${RENDER_API_ORIGIN}${normalizedPath}`
    : normalizedPath;
}
