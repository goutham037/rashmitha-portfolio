"use client";

import { useEffect, useState } from "react";
import { tourStops } from "@/lib/content";

export function TourProgress() {
  const [active, setActive] = useState("#hero");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 120);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = tourStops.map((s) => s.id);
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visibleEntries[0]?.target.id) {
          setActive(`#${visibleEntries[0].target.id}`);
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5] },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Page tour"
      className={`fixed bottom-4 left-1/2 z-40 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 transition-all duration-500 ease-out md:bottom-6 md:max-w-xl ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <div className="tour-water flex items-center gap-0.5 overflow-x-auto rounded-2xl p-1 sm:gap-1 sm:p-1.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {tourStops.map((stop) => {
          const isActive = active === stop.href;
          return (
            <a
              key={stop.id}
              href={stop.href}
              className={`group flex min-w-[3.75rem] shrink-0 flex-col items-center rounded-xl px-2 py-2 text-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:min-w-[4.5rem] sm:px-2.5 ${
                isActive
                  ? "bg-accent text-white shadow-sm"
                  : "text-muted hover:bg-badge-bg hover:text-accent"
              }`}
              data-cursor-hover
              data-touch-hover
            >
              <span className="text-[10px] font-bold uppercase tracking-wide">
                {stop.label}
              </span>
              <span
                className={`mt-0.5 text-[9px] font-medium leading-tight ${
                  isActive ? "text-white/85" : "text-muted/80"
                }`}
              >
                {stop.hint}
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
