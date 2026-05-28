"use client";

import { useEffect } from "react";

export function ViewTransitionHandler() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest("a[href^='#']");
      if (!target || !(target instanceof HTMLAnchorElement)) return;
      if (
        typeof document === "undefined" ||
        !("startViewTransition" in document)
      ) {
        return;
      }
      e.preventDefault();
      const href = target.getAttribute("href");
      if (!href) return;
      document.startViewTransition(() => {
        const el = document.querySelector(href);
        el?.scrollIntoView({ behavior: "smooth" });
      });
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
