"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { persistTheme } from "@/components/theme/theme-scope";
import { Button } from "@/components/ui/button";
import type { ThemeScope } from "@/lib/theme";

export function ThemeToggle({ scope }: { scope: ThemeScope }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  function toggleTheme() {
    const next = document.documentElement.classList.contains("dark")
      ? "light"
      : "dark";
    persistTheme(scope, next);
    window.dispatchEvent(new Event("portfolio-theme-change"));
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-lg"
      data-theme-ready={ready ? "true" : "false"}
      onClick={toggleTheme}
    >
      <span className="dark:hidden">
        <Moon aria-hidden="true" />
        <span className="sr-only">Ativar tema escuro</span>
      </span>
      <span className="hidden dark:inline-flex">
        <Sun aria-hidden="true" />
        <span className="sr-only">Ativar tema claro</span>
      </span>
    </Button>
  );
}
