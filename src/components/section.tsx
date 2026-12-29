import type { ReactNode } from "react";
import { Reveal } from "./reveal";

type SectionProps = {
  id: string;
  index: string;
  label: string;
  title: string;
  children: ReactNode;
};

/**
 * Editorial section frame: a sticky mono label rail on the left,
 * a statement title and content on the right, separated by a hairline.
 */
export function Section({ id, index, label, title, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-16 border-t border-line">
      <div className="container-fluid grid gap-x-8 gap-y-10 py-28 md:grid-cols-12 md:py-40">
        <div className="md:col-span-3">
          <p className="font-mono text-label uppercase text-faint md:sticky md:top-28">
            <span aria-hidden className="text-accent">
              {index}
            </span>
            <span aria-hidden className="mx-2 text-line-strong">
              /
            </span>
            {label}
          </p>
        </div>
        <div className="md:col-span-9">
          <Reveal>
            <h2
              id={`${id}-title`}
              className="max-w-[18ch] text-balance text-title font-medium text-fg md:max-w-[22ch]"
            >
              {title}
            </h2>
          </Reveal>
          <div className="mt-14 md:mt-20">{children}</div>
        </div>
      </div>
    </section>
  );
}
