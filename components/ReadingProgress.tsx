"use client";

import { useEffect, useState } from "react";

// Thin reading-progress line fixed to the top of the viewport.
// Rendered outside animated wrappers: a transformed ancestor would break
// `fixed` positioning, so this component must stay a direct page child.
export default function ReadingProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const el = document.documentElement;
      const total = el.scrollHeight - el.clientHeight;
      setProgress(total > 0 ? Math.min(1, el.scrollTop / total) : 0);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      className="fixed left-0 top-0 z-50 h-[3px] w-full origin-left bg-porcelain"
      style={{ transform: `scaleX(${progress})` }}
      aria-hidden="true"
    />
  );
}
