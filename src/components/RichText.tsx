import { Fragment } from "react";
import type { TextSegment } from "@/data/portfolio";

export function RichText({ segments }: { segments: TextSegment[] }) {
  return (
    <>
      {segments.map((segment, index) => {
        if (typeof segment === "string") {
          return <Fragment key={index}>{segment}</Fragment>;
        }

        if ("code" in segment) {
          return (
            <code
              key={index}
              className="rounded bg-slate-800/80 px-1.5 py-0.5 font-mono text-xs text-slate-300"
            >
              {segment.code}
            </code>
          );
        }

        return (
          <a
            key={index}
            href={segment.url}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={`${segment.label} (opens in a new tab)`}
            className="font-medium text-slate-200 transition-colors hover:text-teal-300 focus-visible:text-teal-300"
          >
            {segment.label}
          </a>
        );
      })}
    </>
  );
}
