"use client";

import { useState } from "react";

// Process widgets: Rakib's real working rules shown as small product UI,
// not claimed in copy. Audit first, preview before live, verified live.
const tabs = [
  {
    id: "audit",
    label: "Audit first",
    copy: "I check your site, Google profile and socials before quoting anything. The quote is based on what is actually leaking, not a guess.",
    url: "yoursite.com, audit",
    rows: [
      { label: "Website speed", chip: "OK", ok: true },
      { label: "Google profile", chip: "FIX", ok: false },
      { label: "Offer pages", chip: "MISSING", ok: false },
      { label: "WhatsApp path", chip: "FIX", ok: false },
    ],
    footer: "3 fixes found. Quote based on facts.",
  },
  {
    id: "preview",
    label: "Preview before live",
    copy: "You see the exact version first, on a preview link. Nothing goes live, is published or is sent without your word.",
    url: "preview.yoursite.com",
    rows: [
      { label: "Homepage", chip: "READY", ok: true },
      { label: "Offer pages", chip: "READY", ok: true },
      { label: "Your approval", chip: "WAITING", ok: false },
    ],
    footer: "Your live site keeps taking enquiries meanwhile.",
  },
  {
    id: "verified",
    label: "Verified live",
    copy: "After launch I check the real domain, page by page. Not a preview screenshot, the actual site your customers use.",
    url: "yoursite.com, live checks",
    rows: [
      { label: "Pages load", chip: "✓", ok: true },
      { label: "Forms send", chip: "✓", ok: true },
      { label: "Google sees it", chip: "✓", ok: true },
      { label: "WhatsApp opens", chip: "✓", ok: true },
    ],
    footer: "Checked on the real domain.",
  },
];

export default function ProcessTabs() {
  const [active, setActive] = useState(0);
  const tab = tabs[active];

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
      <div>
        {tabs.map((t, i) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setActive(i)}
            aria-pressed={active === i}
            className="block w-full border-t border-line py-6 text-left"
          >
            <span
              className={`font-display text-2xl font-extrabold uppercase tracking-tight transition sm:text-3xl ${
                active === i ? "text-accent" : "text-porcelain/50"
              }`}
            >
              {t.label}
            </span>
            {active === i && (
              <span className="mt-3 block max-w-prose text-base leading-relaxed text-mist">
                {t.copy}
              </span>
            )}
          </button>
        ))}
        <div className="border-t border-line" />
      </div>

      <div className="self-start border border-line bg-panel">
        <div className="flex items-center gap-2 border-b border-line px-5 py-3.5">
          <span className="h-2.5 w-2.5 rounded-full bg-porcelain/25" />
          <span className="h-2.5 w-2.5 rounded-full bg-porcelain/25" />
          <span className="h-2.5 w-2.5 rounded-full bg-porcelain/25" />
          <span className="ml-3 text-sm text-mist">{tab.url}</span>
        </div>
        <div key={tab.id} className="word-in px-5 py-2">
          {tab.rows.map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between border-b border-line py-4 last:border-b-0"
            >
              <span className="text-base text-porcelain">{row.label}</span>
              <span
                className={`px-2.5 py-1 text-xs font-bold tracking-wide ${
                  row.ok
                    ? "bg-[#1E3A2A] text-[#5FD68B]"
                    : "bg-[#3A2415] text-[#F59E6C]"
                }`}
              >
                {row.chip}
              </span>
            </div>
          ))}
        </div>
        <p className="border-t border-line px-5 py-4 text-sm font-semibold text-porcelain">
          {tab.footer}
        </p>
      </div>
    </div>
  );
}
