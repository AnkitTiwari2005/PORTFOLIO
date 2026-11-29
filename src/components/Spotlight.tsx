"use client";

import { useEffect, useRef } from "react";

const INITIAL_SPOTLIGHT =
  "radial-gradient(600px at 240px 180px, rgba(29, 78, 216, 0.15), transparent 80%)";

export function Spotlight() {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = overlayRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let frameId = 0;
    let latestX = 240;
    let latestY = 180;

    const updateBackground = () => {
      frameId = 0;
      el.style.background = `radial-gradient(600px at ${latestX}px ${latestY}px, rgba(29, 78, 216, 0.15), transparent 80%)`;
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      latestX = event.clientX;
      latestY = event.clientY;
      if (!frameId) {
        frameId = window.requestAnimationFrame(updateBackground);
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 transition duration-300"
      style={{ background: INITIAL_SPOTLIGHT }}
    />
  );
}
