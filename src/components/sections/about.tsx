import { about } from "@/data/site";
import { Reveal } from "../reveal";
import { Section } from "../section";

export function About() {
  const [first, ...rest] = about.paragraphs;
  return (
    <Section id="about" index="01" label="About" title={about.title}>
      <div className="max-w-[60ch] space-y-6">
        <Reveal>
          <p className="text-intro text-fg">{first}</p>
        </Reveal>
        {rest.map((p, i) => (
          <Reveal key={i} delay={0.05 * (i + 1)}>
            <p className="text-[1.0625rem] leading-[1.7] text-muted">{p}</p>
          </Reveal>
        ))}
      </div>

      <ul className="mt-20 grid gap-x-8 gap-y-10 border-t border-line pt-10 sm:grid-cols-3">
        {about.principles.map((p, i) => (
          <li key={p.title}>
            <Reveal delay={0.06 * i}>
              <p className="font-mono text-label uppercase text-faint">
                <span className="text-accent">0{i + 1}</span>
              </p>
              <h3 className="mt-4 text-[1.0625rem] font-medium tracking-[-0.02em] text-fg">{p.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{p.body}</p>
            </Reveal>
          </li>
        ))}
      </ul>

      <div className="mt-20 grid gap-14 border-t border-line pt-10 lg:grid-cols-2">
        <Reveal>
          <h3 className="font-mono text-label uppercase text-faint">Education</h3>
          <p className="mt-5 text-[1.0625rem] font-medium tracking-[-0.02em] text-fg">
            {about.education.school}
          </p>
          <p className="mt-1 text-[0.9375rem] text-muted">{about.education.degree}</p>
          <p className="tabular mt-1 text-[0.9375rem] text-faint">
            {about.education.period} · {about.education.detail}
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h3 className="font-mono text-label uppercase text-faint">Recognition</h3>
          <ul className="mt-5 divide-y divide-line">
            {about.recognition.map((r) => (
              <li
                key={r.title}
                className="flex items-baseline justify-between gap-6 py-3 first:pt-0"
              >
                <div>
                  <p className="text-[0.9375rem] font-medium tracking-[-0.01em] text-fg">{r.title}</p>
                  <p className="mt-0.5 text-[0.875rem] text-muted">{r.detail}</p>
                </div>
                <span className="tabular font-mono text-label text-faint">{r.year}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
