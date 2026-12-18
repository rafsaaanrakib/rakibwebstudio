"use client";

import { useState } from "react";

export type Faq = { q: string; a: string };

export default function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div>
      {faqs.map((faq, i) => (
        <div key={faq.q} className="border-t border-line">
          <button
            type="button"
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
            className="flex w-full items-center justify-between gap-6 py-6 text-left"
          >
            <span className="font-display text-lg font-bold tracking-tight text-porcelain sm:text-xl">
              {faq.q}
            </span>
            <span
              aria-hidden="true"
              className={`shrink-0 font-display text-2xl font-extrabold text-accent transition-transform duration-300 ${
                open === i ? "rotate-45" : ""
              }`}
            >
              +
            </span>
          </button>
          {open === i && (
            <p className="max-w-3xl pb-7 text-base leading-relaxed text-mist">
              {faq.a}
            </p>
          )}
        </div>
      ))}
      <div className="border-t border-line" />
    </div>
  );
}
