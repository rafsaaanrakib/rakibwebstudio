import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import FaqAccordion from "@/components/FaqAccordion";

export const metadata: Metadata = {
  alternates: { canonical: "/faq" },
  title: "FAQ — Pricing, Timelines, Ownership",
  description:
    "Straight answers on website pricing, timelines, payments, ownership and working with Rakib Web Studio from anywhere in the world.",
};

const faqs = [
  {
    q: "What does a website cost?",
    a: "Websites start from $800, growth work from $300 a month, ongoing care from $100 a month. Every project gets a fixed written quote before work starts, based on the free audit, not a guess.",
  },
  {
    q: "How do payments work?",
    a: "Half to start, half at launch, by card or bank transfer. The quote, scope and timeline are in writing before any payment.",
  },
  {
    q: "How long does it take?",
    a: "Most websites ship in 2 to 4 weeks once content is ready. You see a preview first, and nothing goes live without your word.",
  },
  {
    q: "Do you only work in Bangladesh?",
    a: "No. I am based in Chattogram and work with businesses worldwide, over WhatsApp, email and calls in your timezone's overlap. My working hours are 10 AM to 10 PM Asia/Dhaka.",
  },
  {
    q: "What do you need from me to start?",
    a: "Your website or social page, and what you sell. The free audit comes first: five fixes, checked by hand, then a fixed quote if you want them done.",
  },
  {
    q: "Who owns the website?",
    a: "You do. Your domain, your content, your accounts. No lock-in, and handover includes everything you need to run it.",
  },
  {
    q: "Can you fix my existing website instead of rebuilding?",
    a: "Often, yes. The audit shows what is leaking. If fixes beat a rebuild, the quote says so. I would rather sell you the smaller job that works.",
  },
  {
    q: "What happens after launch?",
    a: "Launch checks on the real domain, then handover. Ongoing care from $100 a month keeps offers updated, pages current and numbers watched, if you want a partner after launch.",
  },
];

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
      <Reveal>
        <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-mist">
          <span className="text-accent">FAQ</span>
          {"  —  "}Straight answers
        </p>
        <h1 className="mt-5 max-w-3xl font-display text-5xl font-medium leading-[1.04] tracking-tight text-porcelain sm:text-6xl">
          Questions, answered straight
        </h1>
      </Reveal>

      <div className="mt-14">
        <FaqAccordion faqs={faqs} />
      </div>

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
            Ask something else
          </Link>
        </div>
      </Reveal>
    </div>
  );
}
