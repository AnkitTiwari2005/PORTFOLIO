"use client";

import { useEffect, useState } from "react";
import type { NavItem } from "@/data/portfolio";

export function SidebarNav({ items }: { items: NavItem[] }) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    if (items.length === 0) return;

    let frameId = 0;

    const syncActiveSection = () => {
      frameId = 0;

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 48;
      if (atBottom) {
        setActiveId(items[items.length - 1].id);
        return;
      }

      const triggerY = window.innerHeight * 0.32;
      let currentId = items[0].id;

      for (const item of items) {
        const section = document.getElementById(item.id);
        if (!section) continue;
        if (section.getBoundingClientRect().top <= triggerY) {
          currentId = item.id;
        }
      }

      setActiveId(currentId);
    };

    const onScroll = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(syncActiveSection);
      }
    };

    syncActiveSection();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, [items]);

  return (
    <nav className="nav hidden lg:block" aria-label="In-page jump links">
      <ul className="mt-16 w-max">
        {items.map((item) => {
          const isActive = activeId === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={() => setActiveId(item.id)}
                aria-current={isActive ? "location" : undefined}
                className="group flex items-center py-3"
              >
                <span
                  className={`mr-4 h-px transition-all group-hover:w-16 group-hover:bg-slate-200 group-focus-visible:w-16 group-focus-visible:bg-slate-200 motion-reduce:transition-none ${
                    isActive ? "w-16 bg-slate-200" : "w-8 bg-slate-600"
                  }`}
                />
                <span
                  className={`text-xs font-bold uppercase tracking-widest transition-colors group-hover:text-slate-200 group-focus-visible:text-slate-200 ${
                    isActive ? "text-slate-200" : "text-slate-500"
                  }`}
                >
                  {item.label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
