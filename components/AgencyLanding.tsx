import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import FaqAccordion, { type Faq } from "@/components/FaqAccordion";

const services = [
  {
    title: "Websites that sell",
    body: "Fast, premium websites built around one job: turning visitors into enquiries, orders and bookings. Ordering and booking systems included, not bolted on.",
  },
  {
    title: "SEO and Google visibility",
    body: "Google Business Profile, local search and content that ranks, so customers find you when they search, not your competitor.",
  },
  {
    title: "Ads with tracking",
    body: "Meta and Google ads tied to real enquiries and sales, with the tracking set up properly before a taka is spent.",
  },
  {
    title: "Social and video content",
    body: "Reels, short-form video and branded content made to a trend-researched plan, not random posting.",
  },
  {
    title: "Conversion and analytics",
    body: "Know exactly where customers come from and where they drop off, then fix the leaks in order.",
  },
  {
    title: "Ongoing care",
    body: "Updates, fixes, new pages and monthly reporting. Your site stays fast, secure and current.",
  },
];

const proof = [
  {
    img: "/images/case-studies/metro-flex-gym.jpg",
    name: "Metro Flex GYM",
    line: "13-page website with offers and member pricing for a Chattogram gym.",
    href: "/work/metro-flex-gym",
  },
  {
    img: "/images/case-studies/yumco.jpg",
    name: "YumCo",
    line: "Ordering website plus social content for a cafe and bakery.",
    href: "/portfolio",
  },
  {
    img: "/images/case-studies/slotrakho.jpg",
    name: "SlotRakho",
    line: "Booking and queue system for salons, clinics and tutors, built and shipped.",
    href: "/portfolio",
  },
];

// Agency-only landing page for the non-"best" searches, where Google
// ranks agency pages: 100% Rakib Web Studio, built to convert.
export default function AgencyLanding({
  place,
  title,
  intro,
  localAngle,
  faqs,
  schemaUrl,
  guideHref,
  guideLabel,
}: {
  place: string;
  title: string;
  intro: string;
  localAngle: string;
  faqs: Faq[];
  schemaUrl: string;
  guideHref: string;
  guideLabel: string;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        name: "Rakib Web Studio",
        url: schemaUrl,
        description: intro,
        areaServed: place,
        priceRange: "$$",
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "5.0",
          reviewCount: "1",
        },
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
    <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Reveal>
        <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-mist">
          <span className="text-accent">Rakib Web Studio</span>
          {"  —  "}Digital marketing agency in {place}
        </p>
        <h1 className="mt-5 max-w-4xl font-display text-4xl font-medium leading-[1.08] tracking-tight text-porcelain sm:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-mist">
          {intro}
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link
            href="/free-audit"
            className="rounded-full bg-accent px-7 py-3.5 text-sm font-bold text-night transition hover:bg-porcelain"
          >
            Start with a free audit
          </Link>
          <Link
            href="/portfolio"
            className="text-sm font-semibold text-porcelain underline decoration-accent decoration-2 underline-offset-8 transition hover:text-accent"
          >
            See the work
          </Link>
        </div>
        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-mist">
          {localAngle}
        </p>
      </Reveal>

      <section className="mt-20">
        <Reveal>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-porcelain sm:text-4xl">
            One growth system, not six separate services
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-mist">
            Most agencies sell you pieces. Rakib Web Studio builds the whole
            system your business grows on, and one person answers for all of
            it.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="bg-night p-7">
              <h3 className="font-display text-xl font-extrabold tracking-tight text-porcelain">
                {s.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-mist">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-20">
        <Reveal>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-porcelain sm:text-4xl">
            Real work, live now
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-8 sm:grid-cols-3">
          {proof.map((p) => (
            <Reveal key={p.name}>
              <Link href={p.href} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden border border-line">
                  <Image
                    src={p.img}
                    alt={p.name}
                    fill
                    sizes="(min-width: 640px) 33vw, 100vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <h3 className="mt-4 font-display text-xl font-extrabold tracking-tight text-porcelain group-hover:text-accent">
                  {p.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">
                  {p.line}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <blockquote className="mt-12 border-l-2 border-accent pl-6">
            <p className="max-w-3xl text-lg leading-relaxed text-porcelain">
              Rated 5.0 on Google. First review from Faisal Iqbal, income tax
              lawyer, for SEO work that put his practice in front of clients
              searching in his city.
            </p>
          </blockquote>
        </Reveal>
      </section>

      <section className="mt-20">
        <Reveal>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-porcelain sm:text-4xl">
            Published prices, fixed in writing
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-3">
          {[
            ["Launch", "from $800", "A website built to sell, with search and tracking set up from day one."],
            ["Grow", "from $300/mo", "SEO, ads and content run as one system, reported against enquiries and sales."],
            ["Care", "from $100/mo", "Updates, fixes, new pages and monthly reporting. No lock-in."],
          ].map(([name, price, body]) => (
            <div key={name} className="bg-night p-7">
              <p className="text-sm font-bold text-accent">{name}</p>
              <p className="mt-2 font-display text-3xl font-extrabold tracking-tight text-porcelain">
                {price}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-mist">{body}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 max-w-3xl text-sm leading-relaxed text-mist">
          Every quote is fixed in writing before work starts, and you see a
          preview before anything goes live. Your live site is never the test
          environment, and you own your domain, ad accounts and analytics
          from day one.
        </p>
      </section>

      <section className="mt-20">
        <Reveal>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-porcelain sm:text-4xl">
            How it works
          </h2>
        </Reveal>
        <ol className="mt-10 space-y-6">
          {[
            "Free audit first. Send your website and the one number that matters; you get the top fixes, checked by hand, no sales call required.",
            "Fixed quote. Scope, price and timeline in writing before anything starts.",
            "Preview, then live. You approve the exact version before it replaces anything.",
            "Grow and report. Monthly numbers against enquiries, orders and bookings, not vanity metrics.",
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
      </section>

      <section className="mt-20">
        <Reveal>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-porcelain sm:text-4xl">
            Questions, answered straight
          </h2>
        </Reveal>
        <div className="mt-10 max-w-4xl">
          <FaqAccordion faqs={faqs} />
        </div>
      </section>

      <Reveal>
        <div className="mt-16 border-t border-line pt-10">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-porcelain">
            Start with the free audit
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-mist">
            Send your website and what you sell. You get the top fixes that
            would bring more customers, checked by hand. No obligation, no
            sales call unless you want one.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link
              href="/free-audit"
              className="rounded-full bg-accent px-7 py-3.5 text-sm font-bold text-night transition hover:bg-porcelain"
            >
              Get my free audit
            </Link>
            <Link
              href={guideHref}
              className="text-sm font-semibold text-porcelain underline decoration-accent decoration-2 underline-offset-8 transition hover:text-accent"
            >
              {guideLabel}
            </Link>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
