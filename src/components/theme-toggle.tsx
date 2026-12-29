"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Moon, Sun } from "./icons";

type Theme = "light" | "dark";

function applyTheme(next: Theme, animate: boolean) {
  const root = document.documentElement;
  if (animate) {
    root.classList.add("theme-transition");
    window.setTimeout(() => root.classList.remove("theme-transition"), 450);
  }
  root.classList.toggle("dark", next === "dark");
}

const current = (): Theme =>
  document.documentElement.classList.contains("dark") ? "dark" : "light";

// The <html> class is the source of truth; observe it rather than mirroring it in state.
function subscribe(notify: () => void) {
  const observer = new MutationObserver(notify);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}

export function ThemeToggle() {
  const theme = useSyncExternalStore<Theme | null>(subscribe, current, () => null);

  useEffect(() => {
    // Follow the OS only while the visitor hasn't made an explicit choice.
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystem = () => {
      if (localStorage.getItem("theme")) return;
      applyTheme(mq.matches ? "dark" : "light", false);
    };
    mq.addEventListener("change", onSystem);
    return () => mq.removeEventListener("change", onSystem);
  }, []);

  function toggle() {
    const next: Theme = current() === "dark" ? "light" : "dark";
    applyTheme(next, true);
    try {
      localStorage.setItem("theme", next);
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle colour theme"
      aria-pressed={theme === null ? undefined : theme === "dark"}
      className="group relative grid size-9 place-items-center rounded-full text-muted transition-colors duration-200 hover:text-fg"
    >
      <Sun className="absolute size-[1.0625rem] scale-100 rotate-0 transition-all duration-500 ease-out-expo dark:scale-50 dark:-rotate-90 dark:opacity-0" />
      <Moon className="absolute size-[1.0625rem] scale-50 rotate-90 opacity-0 transition-all duration-500 ease-out-expo dark:scale-100 dark:rotate-0 dark:opacity-100" />
    </button>
  );
}
