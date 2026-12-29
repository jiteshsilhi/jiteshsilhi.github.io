import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { ArrowRight, ArrowUpRight } from "./icons";

type Common = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  variant?: "primary" | "secondary";
  icon?: "right" | "up-right" | ReactNode;
};

/** Pill-less, squared button. Primary inverts to accent on hover. */
export function Button({
  children,
  variant = "primary",
  icon = "right",
  className,
  ...rest
}: Common) {
  const Icon = icon === "right" ? ArrowRight : icon === "up-right" ? ArrowUpRight : null;
  return (
    <a
      {...rest}
      className={cn(
        "group inline-flex h-12 items-center gap-3 rounded-md px-5 text-[0.9375rem] font-medium tracking-[-0.01em]",
        "transition-[background-color,color,border-color] duration-200",
        variant === "primary"
          ? "bg-fg text-bg hover:bg-accent hover:text-accent-fg"
          : "border border-line-strong text-fg hover:border-fg",
        className,
      )}
    >
      {children}
      {Icon ? (
        <Icon className="size-4 transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-px" />
      ) : (
        icon
      )}
    </a>
  );
}
