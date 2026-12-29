import { stack } from "@/data/site";
import { Reveal } from "../reveal";
import { Section } from "../section";

export function TechStack() {
  return (
    <Section
      id="stack"
      index="04"
      label="Stack"
      title="What I work with, grouped by what it's for."
    >
      <dl className="border-t border-line">
        {stack.map((group, i) => (
          <Reveal key={group.label} delay={0.04 * i}>
            <div className="grid gap-x-8 gap-y-3 border-b border-line py-7 md:grid-cols-[13rem_1fr] md:items-baseline">
              <dt className="font-mono text-label uppercase text-faint">{group.label}</dt>
              <dd>
                <ul className="flex flex-wrap items-baseline gap-x-8 gap-y-2">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className={
                        item.primary
                          ? "text-[clamp(1.25rem,2.2vw,1.625rem)] font-medium tracking-[-0.03em] text-fg"
                          : "text-[clamp(1.125rem,2vw,1.375rem)] tracking-[-0.025em] text-muted"
                      }
                    >
                      {item.name}
                      {item.note && (
                        <span className="ml-2 font-mono text-label uppercase tracking-[0.08em] text-faint">
                          {item.note}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </Reveal>
        ))}
      </dl>
    </Section>
  );
}
