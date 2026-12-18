"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import LiveClock from "@/components/dark/LiveClock";

// Reference-structure header: mega-dropdowns (Work / Services / About),
// Process, Reviews, dominant Free audit pill, full-screen numbered menu.
const industries = [
  "Gyms and fitness",
  "Cafes and bakeries",
  "Salons, clinics, tutors",
  "Shops and e-commerce",
  "Local services",
  "Creators and coaches",
];

const latestWork = [
  {
    name: "Metro Flex Gym",
    image: "/images/case-studies/metro-flex-gym.jpg",
    href: "/work/metro-flex-gym",
  },
  {
    name: "YumCo",
    image: "/images/case-studies/yumco.jpg",
    href: "/portfolio",
  },
  {
    name: "SlotRakho",
    image: "/images/case-studies/slotrakho.jpg",
    href: "/portfolio",
  },
];

const services = [
  "Websites",
  "Search and ads",
  "Content and video",
  "Ordering systems",
  "Booking systems",
  "Ongoing care",
];

const menuLinks = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/process", label: "Process" },
  { href: "/about", label: "About" },
  { href: "/reviews", label: "Reviews" },
  { href: "/faq", label: "FAQ" },
  { href: "/free-audit", label: "Free audit" },
  { href: "/contact", label: "Contact" },
];

function Dropdown({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="group relative">
      <button
        type="button"
        className="flex items-center gap-1.5 py-2 text-sm font-medium text-mist transition-colors hover:text-porcelain"
      >
        {label}
        <span aria-hidden="true" className="text-[10px]">
          ▾
        </span>
      </button>
      <div className="invisible absolute left-1/2 top-full z-50 w-[34rem] -translate-x-1/2 pt-3 opacity-0 transition duration-200 group-hover:visible group-hover:opacity-100">
        <div className="border border-line bg-panel p-6 shadow-2xl">
          {children}
        </div>
      </div>
    </div>
  );
}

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

          <nav className="hidden items-center gap-7 lg:flex">
            <Dropdown label="Work">
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mist">
                    Industries
                  </p>
                  <div className="mt-4 flex flex-col gap-2.5">
                    {industries.map((name) => (
                      <Link
                        key={name}
                        href="/free-audit"
                        className="text-sm font-medium text-porcelain transition hover:text-accent"
                      >
                        {name}
                      </Link>
                    ))}
                    <Link
                      href="/work"
                      className="mt-2 text-sm font-semibold text-accent"
                    >
                      All case studies
                    </Link>
                  </div>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mist">
                    Latest work
                  </p>
                  <div className="mt-4 flex flex-col gap-3">
                    {latestWork.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="group/item flex items-center gap-3"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.image}
                          alt=""
                          className="h-11 w-16 object-cover"
                        />
                        <span className="text-sm font-semibold text-porcelain transition group-hover/item:text-accent">
                          {item.name}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </Dropdown>

            <Dropdown label="Services">
              <div className="flex flex-col gap-2.5">
                {services.map((name) => (
                  <Link
                    key={name}
                    href="/services"
                    className="text-sm font-medium text-porcelain transition hover:text-accent"
                  >
                    {name}
                  </Link>
                ))}
                <Link
                  href="/free-audit"
                  className="mt-2 text-sm font-semibold text-accent"
                >
                  Start with a free audit
                </Link>
              </div>
            </Dropdown>

            <Dropdown label="About">
              <div className="grid grid-cols-2 gap-8">
                <div className="flex flex-col gap-2.5">
                  {[
                    { href: "/about", label: "About" },
                    { href: "/process", label: "Process" },
                    { href: "/reviews", label: "Reviews" },
                    { href: "/faq", label: "FAQ" },
                  ].map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="text-sm font-medium text-porcelain transition hover:text-accent"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
                <div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/rakib-about.jpg"
                    alt="Rakib Ahmed"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <p className="mt-3 flex items-center gap-2 text-xs text-mist">
                    <span className="h-2 w-2 rounded-full bg-[#5FD68B]" />
                    Online. <LiveClock />.
                  </p>
                </div>
              </div>
            </Dropdown>

            <Link
              href="/process"
              className="text-sm font-medium text-mist transition-colors hover:text-porcelain"
            >
              Process
            </Link>
            <Link
              href="/reviews"
              className="text-sm font-medium text-mist transition-colors hover:text-porcelain"
            >
              Reviews
            </Link>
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

          <div className="flex items-center gap-4 lg:hidden">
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
                    <span className="font-mono text-sm text-accent">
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
