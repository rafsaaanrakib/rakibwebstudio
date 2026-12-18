import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import ProcessTabs from "@/components/dark/ProcessTabs";

export const metadata: Metadata = {
  alternates: { canonical: "/process" },
  title: "Process — Audit First, Verified Live",
  description:
    "How Rakib Web Studio works: free audit first, fixed written quote, preview before live, verified-live launch checks, handover with no lock-in.",
};

const steps = [
  {
    name: "Free audit",
    copy: "Send your website. I check it by hand and reply with the top 5 fixes within 1 business day. No obligation, no sales call required.",
  },
  {
    name: "Short call",
    copy: "If the audit makes sense, we talk through your business, your customers and what the system needs to do. Thirty minutes, plain language.",
  },
  {
    name: "Fixed written quote",
    copy: "Scope, timeline and price in writing before work starts. Websites from $800. No hourly surprises.",
  },
  {
    name: "Preview build",
    copy: "Your new site is built on a preview link. Your live site keeps taking enquiries the whole time. Nothing goes live without your word.",
  },
  {
    name: "Revisions",
    copy: "You review the exact version, I adjust. We iterate on the preview until it is right, not on your customers.",
  },
  {
    name: "Verified live",
    copy: "Launch day checks on the real domain: pages load, forms send, Google sees it, WhatsApp opens. Checked, not assumed.",
  },
  {
    name: "Handover and care",
    copy: "Your domain, your content, your accounts. Ongoing care from $100 a month if you want offers updated and numbers watched.",
  },
];

export default function ProcessPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
      <Reveal>
        <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-mist">
          <span className="text-accent">Process</span>
          {"  —  "}How I work
        </p>
        <h1 className="mt-5 max-w-3xl font-display text-5xl font-medium leading-[1.04] tracking-tight text-porcelain sm:text-6xl">
          Audit first. Staging, always. Verified live.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mist">
          One person, start to finish. The same three rules on every project,
          so your business is never the test environment.
        </p>
      </Reveal>

      <div className="mt-16">
        <ProcessTabs />
      </div>

      <section className="mt-24">
        <Reveal>
          <h2 className="font-display text-4xl font-medium tracking-tight text-porcelain sm:text-5xl">
            Step by step
          </h2>
        </Reveal>
        <div className="mt-12">
          {steps.map((step, i) => (
            <Reveal key={step.name}>
              <div className="grid gap-3 border-t border-line py-8 sm:grid-cols-[5rem_1fr_1.4fr] sm:gap-8">
                <span className="font-mono text-sm text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-2xl font-extrabold tracking-tight text-porcelain">
                  {step.name}
                </h3>
                <p className="max-w-prose text-base leading-relaxed text-mist">
                  {step.copy}
                </p>
              </div>
            </Reveal>
          ))}
          <div className="border-t border-line" />
        </div>
      </section>

      <Reveal>
        <div className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link
            href="/free-audit"
            className="rounded-full bg-accent px-7 py-3.5 text-sm font-bold text-night transition hover:bg-porcelain"
          >
            Start with a free audit
          </Link>
          <Link
            href="/contact"
            className="text-sm font-semibold text-porcelain underline decoration-accent decoration-2 underline-offset-8 transition hover:text-accent"
          >
            Talk to me about your site
          </Link>
        </div>
      </Reveal>
    </div>
  );
}
