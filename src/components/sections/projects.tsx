import { projects, type Project } from "@/data/site";
import { Button } from "../button";
import { ArrowUpRight } from "../icons";
import { Reveal } from "../reveal";
import { Section } from "../section";

/** Five bars echoing the game's hint ladder; they fill in sequence on hover. */
function HintLadder() {
  return (
    <span aria-hidden className="flex items-center gap-1.5">
      {[0, 1, 2, 3, 4].map((i) => (
        <span key={i} className="relative h-[0.1875rem] w-6 overflow-hidden rounded-full bg-line-strong">
          <span
            className="absolute inset-0 origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out-expo group-hover/card:scale-x-100"
            style={{ transitionDelay: `${i * 70}ms` }}
          />
        </span>
      ))}
    </span>
  );
}

function PlaceholderTag() {
  return (
    <span className="ml-2 rounded-sm border border-dashed border-line-strong px-1.5 py-0.5 font-mono text-[0.625rem] uppercase tracking-[0.08em] text-faint">
      Placeholder
    </span>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const live = project.links.find((l) => !l.placeholder);
  const others = project.links.filter((l) => l !== live);

  return (
    <article className="group/card rounded-xl border border-line p-6 transition-colors duration-300 hover:border-line-strong hover:bg-raised md:p-12">
      <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-label uppercase text-faint">
        <p className="flex items-center gap-3">
          <span className="text-accent">{project.index}</span>
          <span aria-hidden className="text-line-strong">
            /
          </span>
          <span className="inline-flex items-center gap-2">
            <span aria-hidden className="size-1.5 rounded-full bg-accent" />
            {project.status}
          </span>
          <span aria-hidden className="text-line-strong">
            /
          </span>
          <span className="tabular">{project.year}</span>
        </p>
        <HintLadder />
      </div>

      <h3 className="mt-10 text-[clamp(2.25rem,5.5vw,4.25rem)] font-medium leading-[0.98] tracking-[-0.045em] text-fg">
        {live ? (
          <a
            href={live.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group/link inline-flex items-start gap-3"
          >
            {project.name}
            <ArrowUpRight className="mt-[0.35em] size-[0.4em] shrink-0 text-faint transition-all duration-300 ease-out-expo group-hover/link:-translate-y-1 group-hover/link:translate-x-1 group-hover/link:text-accent" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ) : (
          project.name
        )}
      </h3>

      <p className="mt-6 max-w-[52ch] text-lead text-muted">{project.summary}</p>

      <dl className="mt-12 grid grid-cols-1 border-t border-line sm:grid-cols-3">
        {project.figures.map((f, i) => (
          <div
            key={f.label}
            className={`flex flex-col py-5 sm:pr-4 ${i > 0 ? "border-t border-line sm:border-l sm:border-t-0 sm:pl-6" : ""}`}
          >
            <dd className="tabular order-1 text-[clamp(1.75rem,3.2vw,2.5rem)] font-medium leading-none tracking-[-0.04em] text-fg">
              {f.value}
            </dd>
            <dt className="order-2 mt-2 text-[0.8125rem] text-faint">{f.label}</dt>
          </div>
        ))}
      </dl>

      <ul className="mt-6 grid gap-x-12 gap-y-8 border-t border-line pt-10 md:grid-cols-2">
        {project.highlights.map((h) => (
          <li key={h.title}>
            <h4 className="text-[1rem] font-medium tracking-[-0.02em] text-fg">{h.title}</h4>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{h.body}</p>
          </li>
        ))}
      </ul>

      <div className="mt-12 flex flex-col gap-8 border-t border-line pt-8 md:flex-row md:items-center md:justify-between">
        <ul
          aria-label="Technologies"
          className="flex flex-wrap gap-x-2 gap-y-1 font-mono text-label uppercase text-faint"
        >
          {project.stack.map((s, i) => (
            <li key={s} className="flex items-center gap-2">
              {i > 0 && (
                <span aria-hidden className="text-line-strong">
                  /
                </span>
              )}
              {s}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center gap-3">
          {live && (
            <Button href={live.href} target="_blank" rel="noopener noreferrer" icon="up-right">
              {live.label}
            </Button>
          )}
          {others.map((l) =>
            l.placeholder ? (
              <span
                key={l.label}
                aria-disabled="true"
                className="inline-flex h-12 items-center rounded-md border border-dashed border-line-strong px-5 text-[0.9375rem] text-faint"
              >
                {l.label}
                <PlaceholderTag />
              </span>
            ) : (
              <Button key={l.label} href={l.href} variant="secondary" icon="up-right">
                {l.label}
              </Button>
            ),
          )}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <Section
      id="work"
      index="03"
      label="Selected work"
      title="Things I've built, kept deliberately few."
    >
      <div className="space-y-6">
        {projects.map((p) => (
          <Reveal key={p.name}>
            <ProjectCard project={p} />
          </Reveal>
        ))}
        {/* PLACEHOLDER: add further projects to `projects` in src/data/site.ts */}
        <Reveal>
          <div className="flex items-center justify-between rounded-xl border border-dashed border-line-strong px-6 py-6 text-[0.9375rem] text-faint md:px-12">
            <p>
              More on the way
              <PlaceholderTag />
            </p>
            <span aria-hidden className="font-mono text-label uppercase">
              02
            </span>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
