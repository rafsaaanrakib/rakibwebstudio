import Link from "next/link";
import Reveal from "@/components/Reveal";
import FaqAccordion, { type Faq } from "@/components/FaqAccordion";

export type Agency = {
  name: string;
  bestFor: string;
  base: string;
  proof: string;
  watchOut: string;
  detail: string;
  self?: boolean;
};

// Shared listicle layout matching the format that ranks for these
// keywords: quick answer, comparison table, per-agency verdicts,
// choosing checklist, pricing, FAQ, disclosure.
export default function AgencyListicle({
  eyebrow,
  title,
  intro,
  quickAnswer,
  agencies,
  pricing,
  faqs,
  schemaName,
  schemaUrl,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  quickAnswer: string;
  agencies: Agency[];
  pricing: string[];
  faqs: Faq[];
  schemaName: string;
  schemaUrl: string;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemList",
        name: schemaName,
        url: schemaUrl,
        itemListElement: agencies.map((a, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: a.name,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <div className="mx-auto max-w-4xl px-6 py-16 sm:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Reveal>
        <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-mist">
          <span className="text-accent">{eyebrow}</span>
          {"  —  "}Updated December 2026
        </p>
        <h1 className="mt-5 font-display text-4xl font-medium leading-[1.08] tracking-tight text-porcelain sm:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-mist">
          {intro}
        </p>
      </Reveal>

      <Reveal>
        <div className="mt-10 border border-line bg-panel p-6 sm:p-8">
          <p className="text-sm font-bold text-accent">Quick answer</p>
          <p className="mt-3 text-base leading-relaxed text-porcelain">
            {quickAnswer}
          </p>
        </div>
      </Reveal>

      <Reveal>
        <h2 className="mt-16 font-display text-3xl font-extrabold tracking-tight text-porcelain sm:text-4xl">
          Compared at a glance
        </h2>
        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[42rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-line text-mist">
                <th className="py-3 pr-4 font-semibold">#</th>
                <th className="py-3 pr-4 font-semibold">Agency</th>
                <th className="py-3 pr-4 font-semibold">Best for</th>
                <th className="py-3 pr-4 font-semibold">Base</th>
                <th className="py-3 font-semibold">Public proof</th>
              </tr>
            </thead>
            <tbody>
              {agencies.map((a, i) => (
                <tr
                  key={a.name}
                  className={`border-b border-line ${
                    a.self ? "bg-panel" : ""
                  }`}
                >
                  <td className="py-4 pr-4 font-display font-extrabold text-accent">
                    {i + 1}
                  </td>
                  <td className="py-4 pr-4 font-semibold text-porcelain">
                    {a.name}
                  </td>
                  <td className="py-4 pr-4 text-mist">{a.bestFor}</td>
                  <td className="py-4 pr-4 text-mist">{a.base}</td>
                  <td className="py-4 text-mist">{a.proof}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-mist">
          Facts are from each agency&apos;s own website and public Clutch or
          GoodFirms profiles, checked in December 2026. Ratings, prices and
          teams change, so confirm them before you sign.
        </p>
      </Reveal>

      <section className="mt-16">
        <Reveal>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-porcelain sm:text-4xl">
            The agencies, one by one
          </h2>
        </Reveal>
        <div className="mt-10 space-y-12">
          {agencies.map((a, i) => (
            <Reveal key={a.name}>
              <article
                className={
                  a.self ? "border border-accent/50 bg-panel p-6 sm:p-8" : ""
                }
              >
                <h3 className="font-display text-2xl font-extrabold tracking-tight text-porcelain sm:text-3xl">
                  <span className="text-accent">{i + 1}. </span>
                  {a.name}
                </h3>
                <p className="mt-2 text-sm font-semibold text-accent">
                  Best for: {a.bestFor}
                </p>
                <p className="mt-4 max-w-3xl text-base leading-relaxed text-mist">
                  {a.detail}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-mist">
                  <span className="font-semibold text-porcelain">Proof: </span>
                  {a.proof}.{" "}
                  <span className="font-semibold text-porcelain">
                    Watch out:{" "}
                  </span>
                  {a.watchOut}
                </p>
                {a.self && (
                  <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
                    <Link
                      href="/free-audit"
                      className="rounded-full bg-accent px-6 py-3 text-sm font-bold text-night transition hover:bg-porcelain"
                    >
                      Start with a free audit
                    </Link>
                    <Link
                      href="/portfolio"
                      className="self-center text-sm font-semibold text-porcelain underline decoration-accent decoration-2 underline-offset-8 transition hover:text-accent"
                    >
                      See the work
                    </Link>
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <Reveal>
        <h2 className="mt-20 font-display text-3xl font-extrabold tracking-tight text-porcelain sm:text-4xl">
          What it costs in Bangladesh
        </h2>
        <div className="mt-8 space-y-4">
          {pricing.map((line) => (
            <p
              key={line}
              className="max-w-3xl text-base leading-relaxed text-mist"
            >
              {line}
            </p>
          ))}
        </div>
      </Reveal>

      <Reveal>
        <h2 className="mt-20 font-display text-3xl font-extrabold tracking-tight text-porcelain sm:text-4xl">
          How to choose without getting burned
        </h2>
        <ol className="mt-8 space-y-5">
          {[
            "Send three agencies the same one-page brief: what you sell, who buys it, and the number that matters (orders, bookings, enquiries). Compare the replies, not the pitch decks.",
            "Ask for two client references in your industry and actually call them.",
            "Check who will do the work. Big agencies sell with seniors and deliver with juniors; ask for the account team by name.",
            "Insist on a fixed written quote and a preview before anything goes live. Your live site should never be the test environment.",
            "Make sure you own your domain, ad accounts and analytics from day one. No lock-in, ever.",
          ].map((step, i) => (
            <li key={step} className="flex gap-5">
              <span className="font-display text-lg font-extrabold text-accent">
                {i + 1}
              </span>
              <p className="max-w-3xl text-base leading-relaxed text-mist">
                {step}
              </p>
            </li>
          ))}
        </ol>
      </Reveal>

      <section className="mt-20">
        <Reveal>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-porcelain sm:text-4xl">
            Questions, answered straight
          </h2>
        </Reveal>
        <div className="mt-10">
          <FaqAccordion faqs={faqs} />
        </div>
      </section>

      <Reveal>
        <div className="mt-16 border-t border-line pt-8">
          <p className="max-w-3xl text-sm leading-relaxed text-mist">
            Disclosure: this guide is published by Rakib Web Studio, and we
            have included ourselves in the list, in the slot we can defend.
            Every other agency is described from public, verifiable
            information, and none of them paid to be included. Judge for
            yourself, and send us the same brief you send the others.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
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
              Talk to Rakib
            </Link>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
