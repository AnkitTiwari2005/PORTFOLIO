import { ArrowUpRightIcon } from "@/components/Icons";
import {
  CardLinkHeading,
  InteractiveCardShell,
} from "@/components/InteractiveCard";
import { RelatedLinks } from "@/components/RelatedLinks";
import { SectionHeading } from "@/components/SectionHeading";
import { TechBadges } from "@/components/TechBadges";
import type { ExperienceItem, ResumeLink } from "@/data/portfolio";

export function ExperienceSection({
  items,
  resume,
}: {
  items: ExperienceItem[];
  resume?: ResumeLink;
}) {
  return (
    <section
      id="experience"
      className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
      aria-label="Work experience"
    >
      <SectionHeading title="Experience" />
      <ol className="group/list">
        {items.map((item) => (
          <li key={`${item.company}-${item.period}`} className="mb-12">
            <InteractiveCardShell>
              <header
                className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-slate-500 sm:col-span-2"
                aria-label={item.ariaPeriod}
              >
                {item.period}
              </header>
              <div className="z-10 sm:col-span-6">
                <CardLinkHeading
                  url={item.url}
                  title={`${item.role} · ${item.company}`}
                  ariaLabel={`${item.role} at ${item.company}`}
                />

                {item.previousRoles?.map((prevRole) => (
                  <div key={prevRole} className="text-slate-500">
                    {prevRole}
                  </div>
                ))}

                <p className="mt-2 text-sm leading-normal">
                  {item.description}
                </p>

                <RelatedLinks links={item.links} />
                <TechBadges technologies={item.technologies} />
              </div>
            </InteractiveCardShell>
          </li>
        ))}
      </ol>

      {resume && (
        <div className="mt-12">
          <a
            href={resume.url}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={`${resume.label} (opens in a new tab)`}
            className="group/link inline-flex items-baseline text-base font-semibold leading-tight text-slate-200 transition-colors hover:text-teal-300 focus-visible:text-teal-300"
          >
            <span>
              {resume.label}
              <ArrowUpRightIcon />
            </span>
          </a>
        </div>
      )}
    </section>
  );
}
