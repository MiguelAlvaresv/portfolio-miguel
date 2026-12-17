export const THEME_STORAGE_KEYS = {
  public: "portfolio-theme-public",
  admin: "portfolio-theme-admin",
} as const;

export type ThemeScope = keyof typeof THEME_STORAGE_KEYS;
export type ThemeChoice = "light" | "dark";

export function isAdminPath(pathname: string): boolean {
  return pathname === "/admin" || pathname.startsWith("/admin/");
}

export function storageKeyForScope(scope: ThemeScope): string {
  return THEME_STORAGE_KEYS[scope];
}

export function resolveTheme(
  stored: string | null,
  prefersDark: boolean,
): ThemeChoice {
  if (stored === "light" || stored === "dark") {
    return stored;
  }
  return prefersDark ? "dark" : "light";
}

export function themeScopeFromPath(pathname: string): ThemeScope {
  return isAdminPath(pathname) ? "admin" : "public";
}
