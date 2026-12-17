"use client";

import { useLayoutEffect } from "react";
import {
  resolveTheme,
  storageKeyForScope,
  type ThemeChoice,
  type ThemeScope as ThemeScopeName,
} from "@/lib/theme";

function prefersDark(): boolean {
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function applyTheme(
  scope: ThemeScopeName,
  choice?: ThemeChoice,
): ThemeChoice {
  const stored =
    choice ?? window.localStorage.getItem(storageKeyForScope(scope));
  const theme = resolveTheme(stored, prefersDark());
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.dataset.theme = theme;
  root.dataset.themeScope = scope;
  root.style.colorScheme = theme;
  return theme;
}

export function persistTheme(scope: ThemeScopeName, theme: ThemeChoice): void {
  window.localStorage.setItem(storageKeyForScope(scope), theme);
  applyTheme(scope, theme);
}

export function ThemeScope({ scope }: { scope: ThemeScopeName }) {
  useLayoutEffect(() => {
    applyTheme(scope);
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      if (window.localStorage.getItem(storageKeyForScope(scope)) === null) {
        applyTheme(scope);
      }
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [scope]);

  return null;
}
