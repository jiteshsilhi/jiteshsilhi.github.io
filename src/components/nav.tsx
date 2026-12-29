"use client";

import { useEffect, useState } from "react";
import { nav, site } from "@/data/site";
import { cn } from "@/lib/cn";
import { ScrollProgress } from "./scroll-progress";
import { ThemeToggle } from "./theme-toggle";

export function Nav() {
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: the section crossing the upper third of the viewport is active.
  useEffect(() => {
    const targets = nav
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    targets.forEach((t) => io.observe(t));
    const hero = document.getElementById("top");
    const heroIo = new IntersectionObserver(([e]) => e.isIntersecting && setActive(""), {
      rootMargin: "-35% 0px -60% 0px",
    });
    if (hero) heroIo.observe(hero);
    return () => {
      io.disconnect();
      heroIo.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 bg-bg transition-[border-color] duration-300",
        "border-b",
        scrolled || open ? "border-line" : "border-transparent",
      )}
    >
      <div className="container-fluid flex h-16 items-center justify-between">
        <div className="flex items-center gap-4">
          <a
            href="#top"
            className="text-[0.9375rem] font-medium tracking-[-0.02em] text-fg"
            aria-label={`${site.name} — back to top`}
            onClick={() => setOpen(false)}
          >
            <span data-dock-dst="name" className="invisible block whitespace-nowrap leading-none">
              {site.name}
              <span className="text-accent">.</span>
            </span>
          </a>
          <span
            data-dock-dst="role" aria-hidden
            className="invisible hidden whitespace-nowrap font-mono text-[0.6875rem] uppercase leading-none tracking-[0.08em] text-faint sm:block"
          >
            {site.title}
          </span>
        </div>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={active === item.id ? "true" : undefined}
              className={cn(
                "group relative px-3 py-2 text-sm transition-colors duration-200",
                active === item.id ? "text-fg" : "text-muted hover:text-fg",
              )}
            >
              {item.label}
              <span
                aria-hidden
                className={cn(
                  "absolute inset-x-3 -bottom-px h-px origin-left bg-accent transition-transform duration-300 ease-out-expo",
                  active === item.id ? "scale-x-100" : "scale-x-0 group-hover:scale-x-50",
                )}
              />
            </a>
          ))}
          <span aria-hidden className="mx-2 h-4 w-px bg-line-strong" />
          <ThemeToggle />
        </nav>

        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="px-3 py-2 font-mono text-label uppercase text-muted transition-colors hover:text-fg"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="border-t border-line bg-bg px-6 pb-6 pt-2 md:hidden"
      >
        <ul>
          {nav.map((item, i) => (
            <li key={item.id} className="border-b border-line last:border-b-0">
              <a
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className="flex items-baseline justify-between py-4 text-2xl font-medium tracking-[-0.03em]"
              >
                {item.label}
                <span className="font-mono text-label text-faint">0{i + 1}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <ScrollProgress />
    </header>
  );
}
