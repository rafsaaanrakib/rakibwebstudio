import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { site, whatsappLink } from "@/data/site";

export const metadata: Metadata = {
  title: "Portfolio — Rakib Web Studio",
  description:
    "Real work by Rakib Web Studio: a 13-page gym website, an ordering website, booking software and more — with live links where they exist.",
};

type Card = {
  name: string;
  tag: string;
  copy: string;
  image: string;
  href?: string;
  cta?: string;
  note?: string;
};

const cards: Card[] = [
  {
    name: "Metro Flex Gym",
    tag: "Fitness · 13-Page Website",
    copy: "Complete website for a 4,200 sq ft gym in Chattogram — membership plans, offers, schedule, gallery and payments, in English and Bangla. Live on its own domain since November 2026, kept current ongoing.",
    image: "/images/case-studies/metro-flex-gym.jpg",
    href: "/work/metro-flex-gym",
    cta: "Read the case study →",
  },
  {
    name: "YumCo",
    tag: "Cafe & Bakery · Ordering Website",
    copy: "Full ordering website for a cafe and bakery — menu, cart, checkout, customer accounts and an admin dashboard where the shop runs its orders, prices and campaigns.",
    image: "/images/case-studies/yumco.jpg",
    href: "https://yumco.pages.dev",
    cta: "Visit live site →",
  },
  {
    name: "SlotRakho",
    tag: "Product · Booking & Queue System",
    copy: "My own booking and queue product for salons, clinics and tutors — customers book by QR code, walk-ins and bookings share one live queue, owners run it from a private dashboard.",
    image: "/images/case-studies/slotrakho.jpg",
    href: "https://slotrakho.rakibwebstudio.com",
    cta: "Visit live site →",
  },
  {
    name: "Rewiso",
    tag: "Product · App Design & Launch",
    copy: "A free spending journal app I founded and launched — helping people see which purchases they regret, and why. Designed, built and marketed end to end.",
    image: "/images/case-studies/rewiso.jpg",
    href: "https://rewiso.vercel.app",
    cta: "Visit live site →",
  },
  {
    name: "Fish & Family",
    tag: "Local Brand · Online Setup & Video",
    copy: "Took a fresh fish delivery business online from zero — Facebook Page, WhatsApp Business and Google Business Profile — plus the product videos that build trust and drive orders.",
    image: "/images/case-studies/fish-and-family.jpg",
    note: "Video work available on request",
  },
  {
    name: "Faisal Iqbal",
    tag: "Income Tax Lawyer · Google Profile + SEO",
    copy: "Created his Google Business Profile from zero, verified it by video, and gave the SEO guidance that keeps it ranking — the studio's first 5-star Google review came from this work.",
    image: "/images/case-studies/faisal-iqbal.jpg",
    href: "/work/faisal-iqbal",
    cta: "Read the case study →",
  },
  {
    name: "WearZana",
    tag: "E-commerce · Website, SEO, Ads",
    copy: "Built the fashion e-commerce store from scratch — responsive storefront, product pages, cart and checkout — then ran its SEO and Facebook ad campaigns.",
    image: "/images/case-studies/wearzana.jpg",
    note: "Past project — store no longer online",
  },
  {
    name: "PeerlessHouse",
    tag: "Affiliate Marketing · WordPress",
    copy: "Custom WordPress build for an affiliate marketing startup — brand-matched design, affiliate link management, SEO structure and analytics.",
    image: "/images/case-studies/peerlesshouse.jpg",
    note: "No public link",
  },
];

export default function PortfolioPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
      <Reveal>
        <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-mist">
          Rakib Web Studio — Selected Work
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold uppercase leading-[1.05] tracking-tight text-porcelain sm:text-6xl">
          Work that grows businesses.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-mist sm:text-lg">
          Websites, ordering systems, software, SEO, ads and video — one
          growth system, built for real businesses in Bangladesh and beyond.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="#work"
            className="bg-accent px-6 py-3 text-sm font-semibold text-night transition hover:bg-porcelain"
          >
            See the work ↓
          </a>
          <a
            href={whatsappLink(
              "Hi Rakib, I saw your portfolio — I want a website that grows my business"
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-line px-6 py-3 text-sm font-semibold text-porcelain transition hover:border-accent hover:text-accent"
          >
            Chat on WhatsApp
          </a>
        </div>
        <p className="mt-6 font-mono text-[11px] uppercase leading-relaxed tracking-[0.18em] text-mist">
          ★ 5.0 on Google · Every project below is real work, with live links
          where they exist
        </p>
      </Reveal>

      <div id="work" className="mt-16 grid gap-x-8 gap-y-14 sm:mt-20 sm:grid-cols-2">
        {cards.map((card) => (
          <Reveal key={card.name}>
            <article>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={card.image}
                alt={`${card.name} — ${card.tag}`}
                className="aspect-video w-full border border-line object-cover"
              />
              <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.22em] text-mist">
                {card.tag}
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold uppercase tracking-tight text-porcelain">
                {card.name}
              </h2>
              <p className="mt-3 max-w-prose text-sm leading-relaxed text-mist sm:text-base">
                {card.copy}
              </p>
              {card.href && card.cta ? (
                card.href.startsWith("http") ? (
                  <a
                    href={card.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-block font-mono text-[11px] uppercase tracking-[0.18em] text-accent transition hover:text-porcelain"
                  >
                    {card.cta}
                  </a>
                ) : (
                  <Link
                    href={card.href}
                    className="mt-4 inline-block font-mono text-[11px] uppercase tracking-[0.18em] text-accent transition hover:text-porcelain"
                  >
                    {card.cta}
                  </Link>
                )
              ) : card.note ? (
                <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-mist/70">
                  {card.note}
                </p>
              ) : null}
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <div className="mt-20 border-t border-line pt-12 sm:mt-24">
          <blockquote className="max-w-3xl">
            <p className="font-serif text-2xl font-medium italic leading-snug text-porcelain sm:text-3xl">
              “Great SEO service with professional guidance and practical
              strategies to improve Google rankings. Highly recommended!”
            </p>
            <footer className="mt-5 font-mono text-[11px] uppercase tracking-[0.22em] text-mist">
              Faisal Iqbal — 5.0 on Google
            </footer>
          </blockquote>
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2">
            <a
              href={site.googleProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent transition hover:text-porcelain"
            >
              Read it on Google →
            </a>
            <Link
              href="/reviews"
              className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent transition hover:text-porcelain"
            >
              Leave a review →
            </Link>
          </div>
        </div>
      </Reveal>

      <Reveal>
        <div className="mt-20 border border-line bg-panel p-7 sm:mt-24 sm:p-10">
          <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-porcelain sm:text-4xl">
            Your business next?
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-mist">
            Tell me what your business needs to grow — a website, an ordering
            system, or the whole growth setup — and I&apos;ll reply with a
            fixed quote. Free 15-minute call first if you prefer to talk.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a
              href={whatsappLink(
                "Hi Rakib, I saw your portfolio — I want a website that grows my business"
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accent px-6 py-3 text-sm font-semibold text-night transition hover:bg-porcelain"
            >
              Chat on WhatsApp
            </a>
            <a
              href={`mailto:${site.contactEmail}`}
              className="font-mono text-[11px] uppercase tracking-[0.18em] text-mist transition hover:text-porcelain"
            >
              {site.contactEmail}
            </a>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
