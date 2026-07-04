"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Reproduces the original `observeAll()` IntersectionObserver: adds `.in`
// to `.fi` elements as they scroll into view. Re-runs on route change.
export function ScrollReveal() {
  const pathname = usePathname();
  useEffect(() => {
    const ob = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("in");
        });
      },
      { threshold: 0.1 },
    );
    const els = document.querySelectorAll(".fi:not(.in)");
    els.forEach((el) => ob.observe(el));
    return () => ob.disconnect();
  }, [pathname]);
  return null;
}
