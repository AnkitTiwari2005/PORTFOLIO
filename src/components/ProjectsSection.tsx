import Image from "next/image";
import { DownloadIcon, StarIcon } from "@/components/Icons";
import {
  CardLinkHeading,
  InteractiveCardShell,
} from "@/components/InteractiveCard";
import { RelatedLinks } from "@/components/RelatedLinks";
import { SectionHeading } from "@/components/SectionHeading";
import { TechBadges } from "@/components/TechBadges";
import type { ProjectItem } from "@/data/portfolio";

export function ProjectsSection({ items }: { items: ProjectItem[] }) {
  return (
    <section
      id="projects"
      className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
      aria-label="Selected projects"
    >
      <SectionHeading title="Projects" />
      <ul className="group/list">
        {items.map((project) => (
          <li key={project.title} className="mb-12">
            <InteractiveCardShell>
              <div className="z-10 sm:order-2 sm:col-span-6">
                <CardLinkHeading url={project.url} title={project.title} />

                <p className="mt-2 text-sm leading-normal">
                  {project.description}
                </p>

                {project.stat && (
                  <a
                    href={project.stat.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`${project.stat.ariaLabel} (opens in a new tab)`}
                    className="relative mt-2 inline-flex items-center text-sm font-medium text-slate-300 transition-colors hover:text-teal-300 focus-visible:text-teal-300"
                  >
                    {project.stat.icon === "star" ? (
                      <StarIcon />
                    ) : (
                      <DownloadIcon />
                    )}
                    <span>{project.stat.label}</span>
                  </a>
                )}

                <RelatedLinks links={project.links} />
                <TechBadges technologies={project.technologies} />
              </div>

              <Image
                alt={project.image.alt}
                loading="lazy"
                width={400}
                height={225}
                sizes="(max-width: 639px) 200px, 160px"
                src={project.image.src}
                className="z-10 mt-4 aspect-video w-[200px] rounded border-2 border-slate-200/10 object-cover object-top transition group-hover:border-slate-200/30 sm:order-1 sm:col-span-2 sm:mt-0 sm:w-full sm:translate-y-1"
              />
            </InteractiveCardShell>
          </li>
        ))}
      </ul>
    </section>
  );
}
