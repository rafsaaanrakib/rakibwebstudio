import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import FreeAuditForm from "@/components/FreeAuditForm";
import FaqAccordion from "@/components/FaqAccordion";

export const metadata: Metadata = {
  alternates: { canonical: "/free-audit" },
  title: "Free Website Audit for Small Businesses",
  description:
    "Send your website and get the top 5 fixes, checked by hand by Rakib Ahmed. Reply within 1 business day, no obligation, no sales call required.",
  openGraph: {
    title: "Free Website Audit for Small Businesses",
    description:
      "The top 5 fixes for your website, checked by hand. Reply within 1 business day.",
    images: [{ url: "/images/case-studies/metro-flex-gym.jpg" }],
  },
};

const checks = [
  {
    name: "Google indexing",
    copy: "Can Google actually see and rank your pages, or is something blocking them?",
  },
  {
    name: "Page titles",
    copy: "Do your titles match what customers type, or what you wish they typed?",
  },
  {
    name: "Mobile speed",
    copy: "How long a phone visitor waits before your offer even appears.",
  },
  {
    name: "Broken links",
    copy: "Dead pages and dead buttons quietly costing you enquiries.",
  },
  {
    name: "Business details",
    copy: "Phone, WhatsApp, hours and location: findable in one tap, everywhere?",
  },
];

const faqs = [
  {
    q: "Is it really free?",
    a: "Yes. You get the top 5 fixes for your website, checked by hand, with no obligation. If you want them fixed, you get a fixed quote. If not, the list is yours to keep.",
  },
  {
    q: "Is this an automated report?",
    a: "No. I open your site myself and check it the way a customer and Google see it. That is why it takes up to 1 business day instead of 10 seconds.",
  },
  {
    q: "Do I have to get on a sales call?",
    a: "No sales call required. The audit arrives by email. A call only happens if you ask for one.",
  },
  {
    q: "I don't have a website yet. Can you still help?",
    a: "Yes. Send your Google profile or social page instead, and the audit covers what to build first and what it should do for your business.",
  },
];

export default function FreeAuditPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
      <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <Reveal>
          <p className="text-sm font-semibold text-accent">Free audit</p>
          <h1 className="mt-4 font-display text-5xl font-extrabold leading-[1.02] tracking-tight text-porcelain sm:text-6xl">
            The top 5 fixes for your website, checked by hand.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-mist">
            Most websites leak enquiries in the same five places. Send yours
            and I will check it myself, then reply with the five fixes that
            matter most, in order.
          </p>

          <div className="mt-12">
            {checks.map((check, i) => (
              <div
                key={check.name}
                className="flex gap-6 border-t border-line py-5"
              >
                <span className="font-display text-sm font-bold text-accent">
                  {i + 1}
                </span>
                <div>
                  <h2 className="font-display text-lg font-bold tracking-tight text-porcelain">
                    {check.name}
                  </h2>
                  <p className="mt-1 max-w-prose text-base leading-relaxed text-mist">
                    {check.copy}
                  </p>
                </div>
              </div>
            ))}
            <div className="border-t border-line" />
          </div>

          <p className="mt-10 max-w-xl text-base leading-relaxed text-mist">
            What this is not: not an automated score, not a 40-page PDF, not
            a sales funnel. Five fixes, plain language, yours to keep.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="lg:sticky lg:top-28">
            <FreeAuditForm />
          </div>
        </Reveal>
      </div>

      <section className="mt-24 sm:mt-32">
        <Reveal>
          <h2 className="font-display text-4xl font-extrabold tracking-tight text-porcelain sm:text-5xl">
            Questions, answered straight
          </h2>
        </Reveal>
        <div className="mt-10">
          <FaqAccordion faqs={faqs} />
        </div>
      </section>
    </div>
  );
}
