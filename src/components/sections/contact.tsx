import { contact, site } from "@/data/site";
import { ArrowUpRight, Download } from "../icons";
import { CopyEmail } from "../copy-email";
import { Reveal } from "../reveal";
import { Section } from "../section";

export function Contact() {
  return (
    <Section id="contact" index="05" label="Contact" title={contact.title}>
      <Reveal>
        <a
          href={`mailto:${site.email}`}
          className="group inline-block break-all text-[clamp(1.5rem,3.4vw,2.75rem)] font-medium leading-tight tracking-[-0.04em] text-fg"
        >
          <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-[position:0_100%] bg-no-repeat pb-1 transition-[background-size] duration-500 ease-out-expo group-hover:bg-[length:100%_2px]">
            {site.email}
          </span>
        </a>
        <div className="mt-8 flex flex-wrap gap-3">
          <CopyEmail />
        </div>
      </Reveal>

      <ul className="mt-16 border-t border-line">
        {contact.links.map((link, i) => (
          <li key={link.label}>
            <Reveal delay={0.05 * i}>
              {link.placeholder ? (
                <div
                  aria-disabled="true"
                  className="flex items-baseline justify-between gap-6 border-b border-line py-5 text-faint"
                >
                  <span className="font-mono text-label uppercase">{link.label}</span>
                  <span className="flex items-center gap-2 text-[0.9375rem]">
                    {link.value}
                    <span className="rounded-sm border border-dashed border-line-strong px-1.5 py-0.5 font-mono text-[0.625rem] uppercase tracking-[0.08em]">
                      Placeholder
                    </span>
                  </span>
                </div>
              ) : (
                <a
                  href={link.href}
                  {...(link.download
                    ? { download: "Jitesh_Silhi_Resume.pdf" }
                    : link.href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  className="group flex items-baseline justify-between gap-6 border-b border-line py-5 transition-colors duration-200 hover:border-fg"
                >
                  <span className="font-mono text-label uppercase text-faint">{link.label}</span>
                  <span className="flex items-center gap-3 text-[0.9375rem] text-fg">
                    {link.value}
                    {link.download ? (
                      <Download className="size-4 text-muted transition-all duration-300 ease-out-expo group-hover:translate-y-0.5 group-hover:text-accent" />
                    ) : (
                      <ArrowUpRight className="size-4 text-muted transition-all duration-300 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                    )}
                  </span>
                </a>
              )}
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
