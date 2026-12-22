export type DesignTheme = "classic" | "daftari";

const KEY = "aulaviva-design-theme";

export function getDesignTheme(): DesignTheme {
  try {
    const q = new URLSearchParams(window.location.search).get("theme");
    const fromQuery: DesignTheme | null =
      q === "2" || q === "daftari" ? "daftari" : q === "1" || q === "classic" ? "classic" : null;
    if (fromQuery) {
      localStorage.setItem(KEY, fromQuery);
      return fromQuery;
    }
    return localStorage.getItem(KEY) === "classic" ? "classic" : "daftari";
  } catch {
    return "classic";
  }
}

export function applyDesignTheme(theme: DesignTheme): void {
  const root = document.documentElement;
  if (theme === "daftari") root.setAttribute("data-theme", "daftari");
  else root.removeAttribute("data-theme");
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    // ignore
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "daftari" ? "#06423E" : "#1D4ED8");
}

