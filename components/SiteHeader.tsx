"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import LiveClock from "@/components/dark/LiveClock";

// Reference-structure header: quiet nav, one dominant Free audit pill,
// full-screen menu with big numbered links and a live availability strip.
const links = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
];

const menuLinks = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/services", label: "Services" },
  { href: "/tools", label: "Free tools" },
  { href: "/ebook", label: "The book" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/reviews", label: "Reviews" },
  { href: "/free-audit", label: "Free audit" },
  { href: "/contact", label: "Contact" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-night/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="leading-none">
            <span className="block font-display text-[17px] font-extrabold tracking-tight text-porcelain">
              Rakib<span className="text-accent">.</span>
            </span>
            <span className="mt-1 block text-[11px] font-semibold text-mist">
              Web studio
            </span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-mist transition-colors hover:text-porcelain"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/free-audit"
              className="rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-night transition hover:bg-porcelain"
            >
              Free audit
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              className="text-sm font-semibold text-porcelain transition hover:text-accent"
            >
              Menu
            </button>
          </nav>

          <div className="flex items-center gap-4 md:hidden">
            <Link
              href="/free-audit"
              className="rounded-full bg-accent px-4 py-2 text-sm font-bold text-night"
            >
              Free audit
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-label="Open menu"
              className="text-sm font-semibold text-porcelain"
            >
              Menu
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-[60] overflow-y-auto bg-night">
          <div className="mx-auto flex min-h-full max-w-6xl flex-col px-6 py-4">
            <div className="flex items-center justify-between">
              <span className="font-display text-[17px] font-extrabold tracking-tight text-porcelain">
                Rakib<span className="text-accent">.</span>
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="text-sm font-semibold text-porcelain transition hover:text-accent"
              >
                Close
              </button>
            </div>

            <div className="grid flex-1 items-center gap-12 py-12 lg:grid-cols-[1.2fr_0.8fr]">
              <nav>
                {menuLinks.map((link, i) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="group flex items-baseline gap-5 border-t border-line py-3.5 last:border-b"
                  >
                    <span className="font-display text-sm font-bold text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-4xl font-extrabold tracking-tight text-porcelain transition group-hover:text-accent sm:text-5xl">
                      {link.label}
                    </span>
                  </Link>
                ))}
              </nav>

              <div className="relative hidden lg:block">
                <div
                  aria-hidden="true"
                  className="absolute -right-6 -top-6 h-48 w-48 rounded-full bg-accent"
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/rakib-about.jpg"
                  alt="Rakib Ahmed"
                  className="relative aspect-[4/5] w-full object-cover"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line py-5 text-sm text-mist">
              <p className="flex items-center gap-2.5">
                <span className="relative flex h-2 w-2">
                  <span className="absolute h-full w-full animate-ping rounded-full bg-[#5FD68B] opacity-60" />
                  <span className="h-2 w-2 rounded-full bg-[#5FD68B]" />
                </span>
                Available now. Taking new projects.
              </p>
              <p>
                <LiveClock />, working worldwide
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
