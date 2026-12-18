import Link from "next/link";
import Reveal from "@/components/Reveal";
import RotatingWord from "@/components/dark/RotatingWord";
import Manifesto from "@/components/dark/Manifesto";
import WorkList, { type WorkItem } from "@/components/dark/WorkList";
import ProcessTabs from "@/components/dark/ProcessTabs";
import LiveClock from "@/components/dark/LiveClock";
import FreeAuditForm from "@/components/FreeAuditForm";
import FaqAccordion from "@/components/FaqAccordion";
import { site, whatsappLink } from "@/data/site";
import type { Metadata } from "next";

// Reference-structure homepage (Rakib's call, 2026-12-18): portrait hero,
// industry worlds, manifesto, work preview, process widgets, proof, FAQ,
// free-audit funnel. Identity, content and proof are Rakib's own.

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  description:
    "Rakib Web Studio — websites, SEO, ads, content and video as one growth system for businesses worldwide. Start with a free audit.",
};

const worlds = [
  {
    name: "Gyms and fitness",
    feature: "Membership plans, offers and joining, without the front-desk bottleneck.",
    color: "#E4572E",
  },
  {
    name: "Cafes and bakeries",
    feature: "Menu, ordering and checkout that turn scrollers into regulars.",
    color: "#D98E4A",
  },
  {
    name: "Salons, clinics and tutors",
    feature: "QR booking and one live queue for walk-ins and appointments.",
    color: "#7FB069",
  },
  {
    name: "Shops and e-commerce",
    feature: "Product pages and checkout built to convert, not just to list.",
    color: "#4A90D9",
  },
  {
    name: "Local services",
    feature: "Google profile, service pages and one-tap contact from every screen.",
    color: "#B565D8",
  },
  {
    name: "Creators and coaches",
    feature: "Content, offers and booking in one place your audience trusts.",
    color: "#D94A6B",
  },
];

const work: WorkItem[] = [
  {
    name: "Metro Flex Gym",
    kind: "Fitness, 13-page website",
    result:
      "Membership plans, offers, schedules and payments in English and Bangla, live on its own domain and kept current.",
    image: "/images/case-studies/metro-flex-gym.jpg",
    alt: "The cardio floor at Metro Flex Gym in Chattogram",
    href: "/work/metro-flex-gym",
    external: false,
  },
  {
    name: "YumCo",
    kind: "Cafe and bakery, ordering website",
    result:
      "Menu, cart, checkout and customer accounts, with a dashboard where the shop runs orders, prices and campaigns.",
    image: "/images/case-studies/yumco.jpg",
    alt: "A tikka sandwich from the YumCo menu",
    href: "https://yumco.pages.dev",
    external: true,
  },
  {
    name: "SlotRakho",
    kind: "Booking and queue product",
    result:
      "QR booking for salons, clinics and tutors. Walk-ins and bookings share one live queue, owners run it from a private dashboard.",
    image: "/images/case-studies/slotrakho.jpg",
    alt: "The SlotRakho wordmark",
    href: "https://slotrakho.rakibwebstudio.com",
    external: true,
  },
  {
    name: "Fish & Family",
    kind: "Local brand, online setup and video",
    result:
      "A fresh fish delivery business taken online from zero: Facebook, WhatsApp Business, Google profile, and the videos that drive orders.",
    image: "/images/case-studies/fish-and-family.jpg",
    alt: "Fish & Family product video still",
    href: "/work/fish-and-family",
    external: false,
  },
  {
    name: "Rewiso",
    kind: "Spending journal app",
    result:
      "A free app I founded and launched, helping people see which purchases they regret and why.",
    image: "/images/case-studies/rewiso.jpg",
    alt: "The Rewiso app",
    href: "https://rewiso.vercel.app",
    external: true,
  },
];

const faqs = [
  {
    q: "What does a website cost?",
    a: "Websites start from $800, growth work from $300 a month, ongoing care from $100 a month. Every project gets a fixed written quote before work starts, based on the audit, not a guess.",
  },
  {
    q: "How long does it take?",
    a: "Most websites ship in 2 to 4 weeks once content is ready. You see a preview first, and nothing goes live without your word.",
  },
  {
    q: "Do you only work in Bangladesh?",
    a: "No. I am based in Chattogram and work with businesses worldwide, over WhatsApp, email and calls in your timezone's overlap.",
  },
  {
    q: "What do you need from me to start?",
    a: "Your website or social page, and what you sell. The free audit comes first: five fixes, checked by hand, then a fixed quote if you want them done.",
  },
  {
    q: "Who owns the website?",
    a: "You do. Your domain, your content, your accounts. No lock-in, and handover includes everything you need to run it.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 pb-20 pt-14 sm:pt-20 lg:grid-cols-[1.15fr_0.85fr] lg:pb-28">
          <div>
            <p className="flex items-center gap-2.5 text-sm font-semibold text-mist">
              <span className="relative flex h-2 w-2">
                <span className="absolute h-full w-full animate-ping rounded-full bg-[#5FD68B] opacity-60" />
                <span className="h-2 w-2 rounded-full bg-[#5FD68B]" />
              </span>
              Available now. <LiveClock />, working worldwide.
            </p>
            <h1 className="mt-6 font-display text-5xl font-extrabold leading-[1.02] tracking-tight text-porcelain sm:text-7xl lg:text-[5.2rem]">
              <span className="rise-line">
                <span style={{ animationDelay: "0.05s" }}>
                  I build growth systems for
                </span>
              </span>
              <span className="rise-line">
                <span style={{ animationDelay: "0.18s" }}>
                  <RotatingWord
                    words={["gyms.", "cafes.", "salons.", "clinics.", "shops."]}
                  />
                  <span className="sr-only">
                    gyms, cafes, salons, clinics and shops
                  </span>
                </span>
              </span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-mist">
              Not one template sold to everyone. Your website, search, ads
              and content built around how your industry actually wins
              customers.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link
                href="/free-audit"
                className="rounded-full bg-accent px-7 py-3.5 text-sm font-bold text-night transition hover:bg-porcelain"
              >
                Start with a free audit
              </Link>
              <a
                href="#work"
                className="text-sm font-semibold text-porcelain underline decoration-accent decoration-2 underline-offset-8 transition hover:text-accent"
              >
                See the work
              </a>
            </div>
            <div className="mt-12 flex flex-wrap gap-x-12 gap-y-6 border-t border-line pt-8">
              <div>
                <p className="font-display text-3xl font-extrabold tracking-tight text-porcelain">
                  5.0
                </p>
                <p className="mt-1 text-sm text-mist">Rated on Google</p>
              </div>
              <div>
                <p className="font-display text-3xl font-extrabold tracking-tight text-porcelain">
                  Live systems
                </p>
                <p className="mt-1 text-sm text-mist">
                  Ordering, booking, 13-page sites
                </p>
              </div>
              <div>
                <p className="font-display text-3xl font-extrabold tracking-tight text-porcelain">
                  Worldwide
                </p>
                <p className="mt-1 text-sm text-mist">
                  Based in Chattogram, Bangladesh
                </p>
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-accent sm:h-80 sm:w-80"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/rakib-about.jpg"
              alt="Rakib Ahmed, founder of Rakib Web Studio"
              className="relative aspect-[4/5] w-full object-cover"
            />
            <div className="absolute -bottom-8 -left-4 sm:-left-8">
              <div className="relative h-28 w-28">
                <svg viewBox="0 0 100 100" className="spin-slow h-full w-full">
                  <defs>
                    <path
                      id="badge-circle"
                      d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
                    />
                  </defs>
                  <text className="fill-porcelain text-[9.5px] font-bold uppercase tracking-[2.5px]">
                    <textPath href="#badge-circle">
                      Available now · Taking new projects ·
                    </textPath>
                  </text>
                </svg>
                <span className="absolute inset-0 flex items-center justify-center font-display text-xl font-extrabold text-accent">
                  R.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industry worlds */}
      <section className="mx-auto max-w-6xl px-6 pb-24 sm:pb-32">
        <Reveal>
          <p className="text-sm font-semibold text-accent">Pick your world</p>
          <h2 className="mt-4 max-w-3xl font-display text-4xl font-extrabold tracking-tight text-porcelain sm:text-5xl">
            Every industry wins customers differently.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-mist sm:text-lg">
            A gym sells memberships, a cafe sells the next visit, a salon
            sells the slot. Your system is built around your money feature,
            not a generic homepage.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {worlds.map((world) => (
            <Link
              key={world.name}
              href="/free-audit"
              className="group bg-night p-7 transition hover:bg-panel"
            >
              <span
                aria-hidden="true"
                className="block h-1.5 w-12"
                style={{ backgroundColor: world.color }}
              />
              <h3 className="mt-6 font-display text-2xl font-extrabold tracking-tight text-porcelain transition group-hover:text-accent">
                {world.name}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-mist">
                {world.feature}
              </p>
              <p className="mt-6 text-sm font-semibold text-porcelain underline decoration-accent decoration-2 underline-offset-8">
                Get my free audit
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Manifesto */}
      <section className="mx-auto max-w-6xl px-6 pb-24 sm:pb-32">
        <Manifesto
          text="Most businesses don't need more posts. They need one system: a website that converts, search that finds them, ads that measure, content that proves. I build that system around how your business actually wins customers."
          highlights={["one system", "actually wins customers"]}
        />
      </section>

      {/* Selected work */}
      <section id="work" className="mx-auto max-w-6xl px-6 pb-24 sm:pb-32">
        <Reveal>
          <p className="text-sm font-semibold text-accent">Selected work</p>
          <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-porcelain sm:text-5xl">
            Real businesses, live links.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-mist sm:text-lg">
            Hover a name to preview it. The full list is on the{" "}
            <Link
              href="/portfolio"
              className="font-semibold text-porcelain underline decoration-accent decoration-2 underline-offset-4 transition hover:text-accent"
            >
              portfolio page
            </Link>
            .
          </p>
        </Reveal>
        <div className="mt-12">
          <WorkList items={work} />
        </div>
      </section>

      {/* How I work */}
      <section className="mx-auto max-w-6xl px-6 pb-24 sm:pb-32">
        <Reveal>
          <p className="text-sm font-semibold text-accent">How I work</p>
          <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-porcelain sm:text-5xl">
            Three rules protect your business.
          </h2>
        </Reveal>
        <div className="mt-12">
          <ProcessTabs />
        </div>
      </section>

      {/* Proof */}
      <section className="border-y border-line bg-panel">
        <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
          <Reveal>
            <blockquote className="max-w-3xl">
              <p className="font-serif text-3xl font-medium italic leading-snug text-porcelain sm:text-4xl">
                “Great SEO service with professional guidance and practical
                strategies to improve Google rankings. Highly recommended!”
              </p>
              <footer className="mt-7 text-sm text-mist">
                Faisal Iqbal, income tax lawyer. Five stars on Google.
              </footer>
            </blockquote>
            <a
              href={site.googleProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-block text-sm font-semibold text-porcelain underline decoration-accent decoration-2 underline-offset-8 transition hover:text-accent"
            >
              Read it on Google
            </a>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <Reveal>
          <p className="text-sm font-semibold text-accent">FAQ</p>
          <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-porcelain sm:text-5xl">
            Questions, answered straight
          </h2>
        </Reveal>
        <div className="mt-10">
          <FaqAccordion faqs={faqs} />
        </div>
      </section>

      {/* Free audit */}
      <section className="border-t border-line">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 sm:py-32 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="text-sm font-semibold text-accent">Start here</p>
            <h2 className="mt-4 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-porcelain sm:text-5xl">
              Send your website. Get the top 5 fixes.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-mist sm:text-lg">
              Checked by hand, in plain language, within 1 business day. No
              obligation and no sales call required. If you want them fixed,
              you get a fixed quote. If not, the list is yours.
            </p>
            <p className="mt-8 flex items-center gap-2.5 text-sm text-mist">
              <span className="relative flex h-2 w-2">
                <span className="absolute h-full w-full animate-ping rounded-full bg-[#5FD68B] opacity-60" />
                <span className="h-2 w-2 rounded-full bg-[#5FD68B]" />
              </span>
              Online now. <LiveClock />.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <FreeAuditForm />
          </Reveal>
        </div>
      </section>

      {/* Chat pill */}
      <a
        href={whatsappLink(
          "Hi Rakib, I saw your website — I want my business to grow online"
        )}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 left-5 z-40 flex items-center gap-2.5 rounded-full bg-porcelain px-4 py-2.5 text-sm font-semibold text-night shadow-2xl transition hover:bg-accent"
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute h-full w-full animate-ping rounded-full bg-[#1E9E57] opacity-60" />
          <span className="h-2 w-2 rounded-full bg-[#1E9E57]" />
        </span>
        Message Rakib
      </a>
    </>
  );
}
