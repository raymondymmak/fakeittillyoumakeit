"use client";

import { useEffect, useRef } from "react";

export function ReadingProgress() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const essay = document.getElementById("essay-body");
    if (!essay) return;

    const update = () => {
      const { height, top } = essay.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, (window.innerHeight * .42 - top) / height));
      if (bar.current) bar.current.style.transform = `scaleX(${progress})`;
    };

    const observer = new ResizeObserver(update);
    observer.observe(essay);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return <div className="reading-progress" aria-hidden="true"><div ref={bar} /></div>;
}
