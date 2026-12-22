import { Capacitor } from "@capacitor/core";

const configuredApiBase = (import.meta.env.VITE_API_BASE_URL || "").trim();
const nativeApiBase = "https://aulaviva.onrender.com";

export const API_BASE_URL = configuredApiBase || (Capacitor.isNativePlatform() ? nativeApiBase : "");

export function apiUrl(path: string): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${API_BASE_URL}${normalizedPath}`;
}

export function appPublicUrl(): string {
  if (Capacitor.isNativePlatform()) return nativeApiBase;
  return typeof window !== "undefined" ? window.location.origin : nativeApiBase;
}
