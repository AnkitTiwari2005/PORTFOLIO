import type { ReactNode } from "react";
import { ArrowUpRightIcon } from "@/components/Icons";

function splitTrailingWord(text: string): { prefix: string; trailing: string } {
  const lastSpaceIndex = text.lastIndexOf(" ");
  if (lastSpaceIndex === -1) {
    return { prefix: "", trailing: text };
  }

  return {
    prefix: text.slice(0, lastSpaceIndex + 1),
    trailing: text.slice(lastSpaceIndex + 1),
  };
}

export function InteractiveCardShell({ children }: { children: ReactNode }) {
  return (
    <div className="group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
      <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg" />
      {children}
    </div>
  );
}

export function CardLinkHeading({
  url,
  title,
  ariaLabel = title,
}: {
  url: string;
  title: string;
  ariaLabel?: string;
}) {
  const { prefix, trailing } = splitTrailingWord(title);

  return (
    <h3 className="font-medium leading-snug text-slate-200">
      <a
        href={url}
        target="_blank"
        rel="noreferrer noopener"
        aria-label={`${ariaLabel} (opens in a new tab)`}
        className="group/link inline-flex items-baseline text-base font-medium leading-tight text-slate-200 hover:text-teal-300 focus-visible:text-teal-300"
      >
        <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block" />
        <span>
          {prefix}
          <span className="inline-block whitespace-nowrap">
            {trailing}
            <ArrowUpRightIcon />
          </span>
        </span>
      </a>
    </h3>
  );
}
