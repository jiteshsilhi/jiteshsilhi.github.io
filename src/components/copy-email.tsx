"use client";

import { useState } from "react";
import { site } from "@/data/site";
import { Check, Copy } from "./icons";

export function CopyEmail() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="group inline-flex h-12 items-center gap-3 rounded-md border border-line-strong px-5 text-[0.9375rem] font-medium tracking-[-0.01em] transition-colors duration-200 hover:border-fg"
    >
      <span aria-live="polite">{copied ? "Copied to clipboard" : "Copy email"}</span>
      {copied ? (
        <Check className="size-4 text-accent" />
      ) : (
        <Copy className="size-4 text-muted transition-colors group-hover:text-fg" />
      )}
    </button>
  );
}
