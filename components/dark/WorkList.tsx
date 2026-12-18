"use client";

import Link from "next/link";
import { useRef, useState } from "react";

export type WorkItem = {
  name: string;
  kind: string;
  result: string;
  image: string;
  alt: string;
  href: string;
  external: boolean;
};

// Work rows with a cursor-following image preview on fine pointers.
// Touch layouts get a thumbnail inside each row instead.
export default function WorkList({
  items,
  tone = "dark",
}: {
  items: WorkItem[];
  tone?: "dark" | "light";
}) {
  const light = tone === "light";
  const [active, setActive] = useState<number | null>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const wrapRef = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setPos({ x: e.clientX, y: e.clientY });
  };

  return (
    <div
      ref={wrapRef}
      onMouseMove={onMove}
      onMouseLeave={() => setActive(null)}
      className="relative"
    >
      {/* Floating preview, desktop only */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-40 hidden md:block"
        style={{
          transform: `translate(${pos.x + 28}px, ${pos.y - 110}px) rotate(-3deg) scale(${active === null ? 0.85 : 1})`,
          opacity: active === null ? 0 : 1,
          transition:
            "transform 0.18s ease-out, opacity 0.25s ease-out",
        }}
      >
        {items.map((item, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={item.name}
            src={item.image}
            alt=""
            width={330}
            height={220}
            loading="lazy"
            className="absolute left-0 top-0 h-[220px] w-[330px] object-cover shadow-2xl"
            style={{ opacity: active === i ? 1 : 0 }}
          />
        ))}
        <div className="h-[220px] w-[330px]" />
      </div>

      <div>
        {items.map((item, i) => {
          const row = (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                className="mb-5 aspect-[16/10] w-full object-cover md:hidden"
              />
              <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2">
                <h3 className={`font-display text-3xl font-extrabold tracking-tight transition group-hover:text-accent sm:text-5xl ${light ? "text-[#16130E]" : "text-porcelain"}`}>
                  {item.name}
                </h3>
                <p className="text-sm font-semibold text-accent">
                  {item.kind}
                </p>
              </div>
              <p className={`mt-3 max-w-2xl text-base leading-relaxed ${light ? "text-[#5C554A]" : "text-mist"}`}>
                {item.result}
              </p>
            </>
          );
          const className = `group block border-t py-8 sm:py-10 ${light ? "border-[#16130E]/15" : "border-line"}`;
          return item.external ? (
            <a
              key={item.name}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className={className}
              onMouseEnter={() => setActive(i)}
            >
              {row}
            </a>
          ) : (
            <Link
              key={item.name}
              href={item.href}
              className={className}
              onMouseEnter={() => setActive(i)}
            >
              {row}
            </Link>
          );
        })}
        <div className={`border-t ${light ? "border-[#16130E]/15" : "border-line"}`} />
      </div>
    </div>
  );
}
