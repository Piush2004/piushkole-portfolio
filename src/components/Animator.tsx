"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Only elements still below the fold are held back, so nothing is hidden without JavaScript.
export default function Animator() {
  const pathname = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.animate = "play";
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12 },
    );

    for (const element of document.querySelectorAll<HTMLElement>("[data-animate]")) {
      if (element.getBoundingClientRect().top < innerHeight * 0.85) continue;
      element.dataset.animate = "wait";
      observer.observe(element);
    }
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
