import { TechLogo } from "@/components/TechLogo";

export function TechBadges({
  technologies,
  ariaLabel = "Technologies used",
}: {
  technologies: string[];
  ariaLabel?: string;
}) {
  if (technologies.length === 0) return null;

  return (
    <ul className="mt-2 flex flex-wrap" aria-label={ariaLabel}>
      {technologies.map((tech) => (
        <li key={tech} className="mr-1.5 mt-2">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300">
            <TechLogo name={tech} className="h-3.5 w-3.5 shrink-0" />
            <span>{tech}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}
