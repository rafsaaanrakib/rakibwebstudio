"use client";

import { useEffect, useRef, useState } from "react";

// Scroll-scrubbed manifesto: words brighten as the paragraph crosses the
// viewport; highlighted phrases land in the accent colour. Renders fully
// lit without JS, the effect takes over on mount.
export default function Manifesto({
  text,
  highlights,
}: {
  text: string;
  highlights: string[];
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [progress, setProgress] = useState(1);
  const words = text.split(" ");
  const highlightSet = new Set(
    highlights.flatMap((phrase) => phrase.split(" "))
  );

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const raw = (vh * 0.88 - rect.top) / (rect.height + vh * 0.35);
      setProgress(Math.min(1, Math.max(0, raw)));
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const lit = Math.floor(progress * words.length);

  return (
    <p
      ref={ref}
      className="max-w-4xl font-display text-3xl font-bold leading-[1.25] tracking-tight sm:text-5xl sm:leading-[1.2]"
    >
      {words.map((word, i) => {
        const clean = word.replace(/[^a-zA-Z']/g, "");
        const isHighlight = highlightSet.has(clean);
        const isLit = i < lit;
        return (
          <span
            key={i}
            className="transition-opacity duration-300"
            style={{
              opacity: isLit ? 1 : 0.16,
              color: isHighlight && isLit ? "#E4572E" : undefined,
            }}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </span>
        );
      })}
    </p>
  );
}
