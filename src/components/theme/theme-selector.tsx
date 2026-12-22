"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { persistTheme } from "@/components/theme/theme-scope";
import {
  resolveTheme,
  storageKeyForScope,
  type ThemeChoice,
  type ThemeScope,
} from "@/lib/theme";

function subscribe(onStoreChange: () => void) {
  window.addEventListener("portfolio-theme-change", onStoreChange);
  return () =>
    window.removeEventListener("portfolio-theme-change", onStoreChange);
}

function readTheme(scope: ThemeScope): ThemeChoice {
  return resolveTheme(
    window.localStorage.getItem(storageKeyForScope(scope)),
    window.matchMedia("(prefers-color-scheme: dark)").matches,
  );
}

export function ThemeSelector({
  scope,
  name,
}: {
  scope: ThemeScope;
  name?: string;
}) {
  const [serverSnapshot] = useState<ThemeChoice>("light");
  const current = useSyncExternalStore(
    subscribe,
    () => readTheme(scope),
    () => serverSnapshot,
  );

  const [ready, setReady] = useState(false);
  useEffect(() => {
    setReady(true);
  }, []);

  function choose(theme: ThemeChoice) {
    persistTheme(scope, theme);
    window.dispatchEvent(new Event("portfolio-theme-change"));
  }

  const groupName = name ?? `theme-${scope}`;

  return (
    <fieldset
      data-theme-ready={ready ? "true" : "false"}
      className="flex gap-2 border-0 p-0"
    >
      <legend className="sr-only">
        {scope === "admin" ? "Tema do painel" : "Tema do site"}
      </legend>
      <ThemeOption
        name={groupName}
        current={current}
        theme="light"
        onChoose={choose}
        label="Claro"
      />
      <ThemeOption
        name={groupName}
        current={current}
        theme="dark"
        onChoose={choose}
        label="Escuro"
      />
    </fieldset>
  );
}

function ThemeOption({
  name,
  current,
  theme,
  label,
  onChoose,
}: {
  name: string;
  current: ThemeChoice;
  theme: ThemeChoice;
  label: string;
  onChoose: (theme: ThemeChoice) => void;
}) {
  const selected = current === theme;
  return (
    <label
      className={`cursor-pointer rounded-lg border bg-surface px-3 py-1.5 text-sm shadow-sm has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/50 ${selected ? "border-primary text-primary" : "border-border text-foreground"}`}
    >
      <input
        className="sr-only"
        type="radio"
        name={name}
        value={theme}
        checked={selected}
        onChange={() => onChoose(theme)}
      />
      {label}
    </label>
  );
}
