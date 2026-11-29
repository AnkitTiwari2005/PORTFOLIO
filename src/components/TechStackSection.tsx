import { SectionHeading } from "@/components/SectionHeading";
import { TechLogo } from "@/components/TechLogo";
import type { TechStackGroup } from "@/data/portfolio";

export function TechStackSection({ groups }: { groups: TechStackGroup[] }) {
  if (groups.length === 0) return null;

  return (
    <section
      id="stack"
      className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
      aria-label="Tech stack"
    >
      <SectionHeading title="Tech Stack" />
      <div className="space-y-8">
        {groups.map((group) => (
          <div
            key={group.category}
            className="grid sm:grid-cols-8 sm:gap-8 md:gap-4"
          >
            <h3 className="mb-3 mt-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500 sm:col-span-2 sm:mb-0">
              {group.category}
            </h3>
            <ul
              className="flex flex-wrap gap-2 sm:col-span-6"
              aria-label={group.category}
            >
              {group.items.map((tech) => (
                <li
                  key={tech}
                  className="inline-flex items-center gap-2 rounded-md border border-slate-800 bg-slate-800/40 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-teal-300/35 hover:bg-slate-800/75"
                >
                  <TechLogo name={tech} colored className="h-4 w-4 shrink-0" />
                  <span>{tech}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
