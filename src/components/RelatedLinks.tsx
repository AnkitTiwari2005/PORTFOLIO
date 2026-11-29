import { LinkChainIcon } from "@/components/Icons";

export interface RelatedLinkItem {
  label: string;
  url: string;
}

export function RelatedLinks({ links }: { links?: RelatedLinkItem[] }) {
  if (!links || links.length === 0) return null;

  return (
    <ul className="mt-2 flex flex-wrap" aria-label="Related links">
      {links.map((link) => (
        <li key={`${link.label}-${link.url}`} className="mr-4">
          <a
            href={link.url}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={`${link.label} (opens in a new tab)`}
            className="relative mt-2 inline-flex items-center text-sm font-medium text-slate-300 transition-colors hover:text-teal-300 focus-visible:text-teal-300"
          >
            <LinkChainIcon />
            <span>{link.label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
