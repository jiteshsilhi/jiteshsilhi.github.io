"use client";

import { m, type Variants } from "framer-motion";
import { metrics, site } from "@/data/site";
import { cn } from "@/lib/cn";
import { Button } from "../button";
import { LocalTime } from "../local-time";
import { ease } from "../reveal";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
};

const mask: Variants = {
  hidden: { y: "108%" },
  show: { y: "0%", transition: { duration: 1.1, ease } },
};

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="container-fluid flex min-h-svh flex-col pb-10 pt-28 md:pt-32"
    >
      <m.div variants={container} initial="hidden" animate="show" className="flex flex-1 flex-col">
        <m.div
          variants={rise}
          className="flex items-center justify-between font-mono text-label uppercase text-faint"
        >
          <span>{site.title}</span>
          <span className="hidden sm:inline">
            {site.location.split(",")[0]} · <LocalTime />
          </span>
        </m.div>

        <div className="flex flex-1 flex-col justify-center py-10 md:py-12">
          <h1 id="hero-title" className="font-medium text-fg text-display">
            <span className="sr-only">{site.name}</span>
            <span aria-hidden className="block overflow-hidden pb-[0.06em]">
              <m.span variants={mask} className="block">
                Jitesh
              </m.span>
            </span>
            <span aria-hidden className="block overflow-hidden pb-[0.06em]">
              <m.span variants={mask} className="block">
                Silhi<span className="text-accent">.</span>
              </m.span>
            </span>
          </h1>

          <div className="mt-10 grid gap-10 md:mt-12 md:grid-cols-12 md:items-end">
            <m.p
              variants={rise}
              className="max-w-[34ch] text-balance text-lead text-muted md:col-span-7 md:max-w-[38ch]"
            >
              {site.tagline}
            </m.p>
            <m.div variants={rise} className="flex flex-wrap gap-3 md:col-span-5 md:justify-end">
              <Button href="#work">View my work</Button>
              <Button href="#contact" variant="secondary" icon="right">
                Get in touch
              </Button>
            </m.div>
          </div>
        </div>

        <m.dl
          variants={rise}
          className="grid grid-cols-2 border-t border-line md:grid-cols-4"
          aria-label="Selected results"
        >
          {metrics.map((metric, i) => (
            <div
              key={metric.value}
              className={cn(
                "flex flex-col py-6 pr-4 md:py-7",
                i % 2 === 1 && "border-l border-line pl-4",
                i >= 2 && "border-t border-line",
                "md:border-t-0",
                i > 0 ? "md:border-l md:border-line md:pl-6" : "md:border-l-0 md:pl-0",
              )}
            >
              <dd className="tabular order-1 text-[clamp(1.5rem,3vw,2.25rem)] font-medium leading-none tracking-[-0.04em] text-fg">
                {metric.value}
              </dd>
              <dt className="order-2 mt-3 max-w-[24ch] text-[0.8125rem] leading-snug text-faint">
                {metric.label}
              </dt>
            </div>
          ))}
        </m.dl>
      </m.div>
    </section>
  );
}
