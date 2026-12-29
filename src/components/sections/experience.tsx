import { experience, type Role } from "@/data/site";
import { cn } from "@/lib/cn";
import { Reveal } from "../reveal";
import { Section } from "../section";

/** Wraps the `emphasis` phrase of a bullet in a stronger tone. */
function Bullet({ text, emphasis }: { text: string; emphasis?: string }) {
  const at = emphasis ? text.indexOf(emphasis) : -1;
  if (!emphasis || at === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <strong className="font-medium text-fg">{emphasis}</strong>
      {text.slice(at + emphasis.length)}
    </>
  );
}

function RoleEntry({ role }: { role: Role }) {
  return (
    <li className="group relative pb-16 pl-8 last:pb-0 md:pl-10">
      {/* Timeline rail */}
      <span aria-hidden className="absolute bottom-0 left-0 top-2 w-px bg-line group-last:hidden" />
      <span
        aria-hidden
        className={cn(
          "absolute left-0 top-[0.5625rem] size-[0.5625rem] -translate-x-1/2 rounded-full border",
          role.current ? "border-accent bg-accent" : "border-line-strong bg-bg",
        )}
      />

      <Reveal className="grid gap-x-8 gap-y-4 md:grid-cols-[11rem_1fr]">
        <div className="font-mono text-label uppercase text-faint md:pt-1.5">
          <p className="tabular">
            {role.start} — {role.end}
          </p>
          {role.current && (
            <p className="mt-2 inline-flex items-center gap-2 text-accent">
              <span aria-hidden className="size-1.5 rounded-full bg-accent" />
              Current
            </p>
          )}
        </div>

        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h3 className="text-[1.375rem] font-medium tracking-[-0.03em] text-fg md:text-[1.625rem]">
              {role.title}
            </h3>
            <p className="tabular text-[clamp(1.25rem,2.2vw,1.75rem)] font-medium tracking-[-0.04em] text-accent">
              {role.headline}
            </p>
          </div>
          <p className="mt-1 text-[0.9375rem] text-muted">
            {role.company} · {role.location}
          </p>

          <ul className="mt-6 space-y-3.5">
            {role.bullets.map((b) => (
              <li
                key={b.text}
                className="relative max-w-[62ch] pl-5 text-[0.96875rem] leading-[1.65] text-muted"
              >
                <span
                  aria-hidden
                  className="absolute left-0 top-[0.8em] h-px w-2.5 bg-line-strong"
                />
                <Bullet {...b} />
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </li>
  );
}

export function Experience() {
  return (
    <Section id="experience" index="02" label="Experience" title="Impact, measured in hours saved.">
      <ol>
        {experience.map((role) => (
          <RoleEntry key={role.title} role={role} />
        ))}
      </ol>
    </Section>
  );
}
