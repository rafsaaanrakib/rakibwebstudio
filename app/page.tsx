import Link from "next/link";
import Reveal from "@/components/Reveal";
import RotatingWord from "@/components/dark/RotatingWord";
import Manifesto from "@/components/dark/Manifesto";
import ProcessTabs from "@/components/dark/ProcessTabs";
import LiveClock from "@/components/dark/LiveClock";
import FreeAuditForm from "@/components/FreeAuditForm";
import FaqAccordion from "@/components/FaqAccordion";
import SignalField from "@/components/advanced/SignalField";
import HorizontalWork, {
  type GalleryItem,
} from "@/components/advanced/HorizontalWork";
import { site, whatsappLink } from "@/data/site";
import type { Metadata } from "next";

// Advanced direction (Rakib's call, 2026-12-18): "poster system".
// A living signal field behind poster-scale type, film grain, marquee,
// horizontal work gallery. Original identity: warm near-black, bone,
// burnt-orange disc. Funnel and proof unchanged and honest.

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  description:
    "Rakib Web Studio — websites, SEO, ads, content and video as one growth system for businesses worldwide. Start with a free audit.",
};

const marqueeItems = [
  "Websites",
  "SEO",
  "Ads",
  "Content",
  "Video",
  "Ordering systems",
  "Booking systems",
  "Ongoing care",
];

const worlds = [
  {
    name: "Gyms and fitness",
    feature:
      "Membership plans, offers and joining, without the front-desk bottleneck.",
    color: "#E4572E",
  },
  {
    name: "Cafes and bakeries",
    feature: "Menu, ordering and checkout that turn scrollers into regulars.",
    color: "#D98E4A",
  },
  {
    name: "Salons, clinics, tutors",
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
    feature:
      "Google profile, service pages and one-tap contact from every screen.",
    color: "#B565D8",
  },
  {
    name: "Creators and coaches",
    feature: "Content, offers and booking in one place your audience trusts.",
    color: "#D94A6B",
  },
];

const work: GalleryItem[] = [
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

function SectionHead({
  index,
  label,
  title,
}: {
  index: string;
  label: string;
  title: string;
}) {
  return (
    <Reveal>
      <p className="flex items-center gap-4 text-sm font-semibold text-mist">
        <span className="font-display font-extrabold text-accent">{index}</span>
        {label}
        <span aria-hidden="true" className="h-px flex-1 bg-line" />
      </p>
      <h2 className="mt-6 max-w-3xl font-display text-4xl font-extrabold uppercase leading-[1.02] tracking-tight text-porcelain sm:text-6xl">
        {title}
      </h2>
    </Reveal>
  );
}

export default function Home() {
  return (
    <div className="grain">
      {/* Hero: signal field + poster type */}
      <section className="relative overflow-hidden">
        <SignalField />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-night/40 via-transparent to-night"
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 pb-16 pt-16 sm:pt-24 lg:grid-cols-[1.2fr_0.8fr] lg:pb-24">
          <div>
            <p className="flex items-center gap-2.5 text-sm font-semibold text-mist">
              <span className="relative flex h-2 w-2">
                <span className="absolute h-full w-full animate-ping rounded-full bg-[#5FD68B] opacity-60" />
                <span className="h-2 w-2 rounded-full bg-[#5FD68B]" />
              </span>
              Rakib Ahmed, growth partner. <LiveClock />.
            </p>
            <h1 className="mt-8 font-display text-[17vw] font-extrabold uppercase leading-[0.92] tracking-tight text-porcelain sm:text-8xl lg:text-[7.5rem]">
              <span className="rise-line">
                <span style={{ animationDelay: "0.05s" }}>Growth</span>
              </span>
              <span className="rise-line">
                <span style={{ animationDelay: "0.16s" }}>systems</span>
              </span>
              <span className="rise-line">
                <span style={{ animationDelay: "0.27s" }}>
                  for{" "}
                  <RotatingWord
                    words={["gyms.", "cafes.", "salons.", "clinics.", "shops."]}
                  />
                  <span className="sr-only">
                    gyms, cafes, salons, clinics and shops
                  </span>
                </span>
              </span>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-mist">
              Website, search, ads and content as one connected system, so
              your business gets found, trusted and chosen. Move your mouse:
              that is what a connected business looks like.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link
                href="/free-audit"
                className="rounded-full bg-accent px-8 py-4 text-sm font-bold text-night transition hover:bg-porcelain"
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
          </div>

          <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -right-8 -top-8 h-56 w-56 rounded-full bg-accent sm:h-72 sm:w-72"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/rakib-about.jpg"
              alt="Rakib Ahmed, founder of Rakib Web Studio"
              className="relative aspect-[4/5] w-full rounded-t-[999px] object-cover"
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

        <div className="relative mx-auto flex max-w-6xl flex-wrap gap-x-12 gap-y-4 px-6 pb-10 text-sm text-mist">
          <p>
            <span className="font-display text-base font-extrabold text-porcelain">
              5.0
            </span>{" "}
            rated on Google
          </p>
          <p>Ordering, booking and 13-page sites live</p>
          <p>Based in Chattogram, working worldwide</p>
        </div>
      </section>

      {/* Marquee */}
      <div className="overflow-hidden border-y border-line py-5" aria-hidden="true">
        <div className="marquee-track flex w-max items-center gap-10 pr-10">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span
              key={i}
              className="flex items-center gap-10 font-display text-2xl font-extrabold uppercase tracking-tight text-porcelain/70"
            >
              {item}
              <span className="h-2 w-2 rounded-full bg-accent" />
            </span>
          ))}
        </div>
      </div>

      {/* Industry worlds */}
      <section className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <SectionHead
          index="01"
          label="Pick your world"
          title="Every industry wins differently"
        />
        <div className="mt-14">
          {worlds.map((world, i) => (
            <Reveal key={world.name}>
              <Link
                href="/free-audit"
                className="group grid items-center gap-3 border-t border-line py-7 transition sm:grid-cols-[5rem_1fr_1.2fr_auto] sm:gap-8"
              >
                <span
                  className="font-display text-4xl font-extrabold tracking-tight"
                  style={{ color: world.color }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-porcelain transition group-hover:text-accent sm:text-3xl">
                  {world.name}
                </h3>
                <p className="max-w-md text-base leading-relaxed text-mist">
                  {world.feature}
                </p>
                <span className="hidden text-sm font-semibold text-porcelain underline decoration-accent decoration-2 underline-offset-8 sm:block">
                  Free audit
                </span>
              </Link>
            </Reveal>
          ))}
          <div className="border-t border-line" />
        </div>
      </section>

      {/* Manifesto */}
      <section className="mx-auto max-w-6xl px-6 pb-24 sm:pb-32">
        <Manifesto
          text="Most businesses don't need more posts. They need one system: a website that converts, search that finds them, ads that measure, content that proves. I build that system around how your business actually wins customers."
          highlights={["one system", "actually wins customers"]}
        />
      </section>

      {/* Selected work: horizontal gallery */}
      <section id="work" className="pb-24 sm:pb-32">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHead
            index="02"
            label="Selected work"
            title="Real businesses. Live links."
          />
          <p className="mt-5 hidden max-w-2xl text-base leading-relaxed text-mist lg:block">
            Keep scrolling. The work moves sideways.
          </p>
        </div>
        <div className="mx-auto mt-14 max-w-6xl px-6 lg:max-w-none lg:px-0">
          <HorizontalWork items={work} />
        </div>
      </section>

      {/* How I work */}
      <section className="mx-auto max-w-6xl px-6 pb-24 sm:pb-32">
        <SectionHead
          index="03"
          label="How I work"
          title="Three rules protect your business"
        />
        <div className="mt-14">
          <ProcessTabs />
        </div>
      </section>

      {/* Proof */}
      <section className="border-y border-line bg-panel">
        <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
          <Reveal>
            <p className="font-display text-7xl font-extrabold tracking-tight text-accent sm:text-8xl">
              5.0
            </p>
            <blockquote className="mt-8 max-w-3xl">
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
        <SectionHead index="04" label="FAQ" title="Answered straight" />
        <div className="mt-12">
          <FaqAccordion faqs={faqs} />
        </div>
      </section>

      {/* Free audit */}
      <section className="relative overflow-hidden border-t border-line">
        <div
          aria-hidden="true"
          className="absolute -left-32 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-accent/15 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-6 py-24 sm:py-32 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="flex items-center gap-4 text-sm font-semibold text-mist">
              <span className="font-display font-extrabold text-accent">05</span>
              Start here
              <span aria-hidden="true" className="h-px flex-1 bg-line" />
            </p>
            <h2 className="mt-6 font-display text-4xl font-extrabold uppercase leading-[1.02] tracking-tight text-porcelain sm:text-6xl">
              Send your website. Get the top 5 fixes.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-mist sm:text-lg">
              Checked by hand, in plain language, within 1 business day. No
              obligation and no sales call required. If you want them fixed,
              you get a fixed quote. If not, the list is yours.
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
    </div>
  );
}
