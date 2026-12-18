"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type GalleryItem = {
  name: string;
  kind: string;
  result: string;
  image: string;
  alt: string;
  href: string;
  external: boolean;
};

// Sticky horizontal work gallery on desktop: vertical scroll drives the
// track sideways. Touch and small screens get a vertical stack instead.
export default function HorizontalWork({ items }: { items: GalleryItem[] }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const section = sectionRef.current;
        if (!section) return;
        const rect = section.getBoundingClientRect();
        const total = section.offsetHeight - window.innerHeight;
        const raw = total > 0 ? -rect.top / total : 0;
        setProgress(Math.min(1, Math.max(0, raw)));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [enabled]);

  const card = (item: GalleryItem, i: number) => {
    const inner = (
      <>
        <div className="relative overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.image}
            alt={item.alt}
            className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105"
          />
          <span className="absolute left-4 top-4 bg-night/80 px-3 py-1.5 text-xs font-bold text-porcelain backdrop-blur">
            {String(i + 1).padStart(2, "0")}
          </span>
        </div>
        <h3 className="mt-6 font-display text-3xl font-extrabold uppercase tracking-tight text-porcelain transition group-hover:text-accent">
          {item.name}
        </h3>
        <p className="mt-2 text-sm font-semibold text-accent">{item.kind}</p>
        <p className="mt-3 max-w-md text-base leading-relaxed text-mist">
          {item.result}
        </p>
      </>
    );
    const className = "group block shrink-0 lg:w-[34rem]";
    return item.external ? (
      <a
        key={item.name}
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {inner}
      </a>
    ) : (
      <Link key={item.name} href={item.href} className={className}>
        {inner}
      </Link>
    );
  };

  if (!enabled) {
    return <div className="space-y-16">{items.map(card)}</div>;
  }

  const shift = progress * 68; // vw travelled across the track

  return (
    <div ref={sectionRef} className="relative" style={{ height: "320vh" }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div
          ref={trackRef}
          className="flex gap-14 px-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))] will-change-transform"
          style={{ transform: `translateX(-${shift}vw)` }}
        >
          {items.map(card)}
          <div className="flex w-[24rem] shrink-0 items-center">
            <Link
              href="/portfolio"
              className="font-display text-4xl font-extrabold uppercase leading-tight tracking-tight text-porcelain transition hover:text-accent"
            >
              See all
              <br />
              the work
            </Link>
          </div>
        </div>
        <div className="mx-auto mt-14 w-full max-w-6xl px-6">
          <div className="h-px w-full bg-line">
            <div
              className="h-px bg-accent transition-[width] duration-150"
              style={{ width: `${progress * 100}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
