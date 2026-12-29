import { site } from "@/data/site";
import { LocalTime } from "./local-time";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-fluid flex flex-col gap-4 py-8 font-mono text-label uppercase text-faint md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name}
          <span className="text-accent">.</span>
        </p>
        <p className="hidden md:block">Next.js · Tailwind · Framer Motion · Geist</p>
        <div className="flex items-center gap-6">
          <span>
            {site.location.split(",")[0]} · <LocalTime />
          </span>
          <a href="#top" className="transition-colors duration-200 hover:text-fg">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
