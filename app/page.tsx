import Link from "next/link";
import Reveal from "@/components/Reveal";
import RotatingWord from "@/components/dark/RotatingWord";
import Manifesto from "@/components/dark/Manifesto";
import WorkList, { type WorkItem } from "@/components/dark/WorkList";
import ProcessTabs from "@/components/dark/ProcessTabs";
import LiveClock from "@/components/dark/LiveClock";
import { site, whatsappLink } from "@/data/site";
import type { Metadata } from "next";

// Design-direction demo (merged, "gallery poster"): gallery light
// editorial base, burnt-orange identity, motion as proof of craft.
// Homepage only; tokens flip the rest coherently for preview.

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  description:
    "Rakib Web Studio — websites, SEO, ads, content and video as one growth system for businesses worldwide. Websites from $800.",
};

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

const services = [
  {
    name: "Websites",
    copy: "Fast, clear websites built to turn visitors into enquiries, orders and bookings.",
  },
  {
    name: "Search and ads",
    copy: "SEO that compounds and ad campaigns measured against real enquiries, not impressions.",
  },
  {
    name: "Content and video",
    copy: "Product video, Reels and photography that show the real business and build trust.",
  },
  {
    name: "Ordering and booking systems",
    copy: "Menus, carts, checkout, queues and dashboards, built for how the business actually runs.",
  },
  {
    name: "Ongoing care",
    copy: "Offers updated, pages kept current, numbers watched. One partner after launch, not a handover and silence.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pt-16 sm:pt-24">
        <p className="text-sm font-semibold text-mist">
          Rakib Ahmed, growth partner. <LiveClock />, working worldwide.
        </p>
        <h1 className="mt-6 max-w-4xl font-display text-5xl font-extrabold leading-[1.02] tracking-tight text-porcelain sm:text-7xl lg:text-[5.5rem]">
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
        <p className="mt-7 max-w-2xl text-lg leading-relaxed text-mist sm:text-xl">
          Website, search, ads and content as one system, so your business
          gets found, trusted and chosen. Fixed pricing, real work, nothing
          live without your word.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link
            href="/contact"
            className="bg-accent px-7 py-3.5 text-sm font-bold text-night transition hover:bg-porcelain"
          >
            Start a project
          </Link>
          <a
            href="#work"
            className="text-sm font-semibold text-porcelain underline decoration-accent decoration-2 underline-offset-8 transition hover:text-accent"
          >
            See the work
          </a>
        </div>
        <p className="mt-8 text-sm text-mist">
          Rated 5.0 on Google. Based in Chattogram, working worldwide.
        </p>

        <Reveal>
          <figure className="relative mt-14 sm:mt-20">
            <div
              aria-hidden="true"
              className="absolute -top-10 right-6 h-40 w-40 rounded-full bg-[#E4572E] sm:-top-14 sm:h-56 sm:w-56"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/case-studies/metro-flex-gym.jpg"
              alt="The cardio floor at Metro Flex Gym in Chattogram"
              className="relative aspect-[16/10] w-full object-cover sm:aspect-[21/10]"
            />
            <div className="absolute -bottom-8 left-4 sm:left-8">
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
            <figcaption className="mt-12 text-sm text-mist sm:mt-14">
              Metro Flex Gym, Chattogram. A 13-page website, live on its own
              domain since November 2026.
            </figcaption>
          </figure>
        </Reveal>
      </section>

      {/* Manifesto */}
      <section className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <Manifesto
          text="Most businesses don't need more posts. They need one system: a website that converts, search that finds them, ads that measure, content that proves. I build that system around how your business actually wins customers."
          highlights={["one system", "actually wins customers"]}
        />
      </section>

      {/* Selected work */}
      <section id="work" className="mx-auto max-w-6xl px-6 pb-24 sm:pb-32">
        <Reveal>
          <h2 className="font-display text-4xl font-extrabold tracking-tight text-porcelain sm:text-5xl">
            Selected work
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-mist sm:text-lg">
            Real businesses, live links. Hover a name to preview it; the full
            list is on the{" "}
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

      {/* What I do */}
      <section className="mx-auto max-w-6xl px-6 pb-24 sm:pb-32">
        <Reveal>
          <h2 className="font-display text-4xl font-extrabold tracking-tight text-porcelain sm:text-5xl">
            What I do
          </h2>
        </Reveal>
        <div className="mt-12">
          {services.map((service) => (
            <Reveal key={service.name}>
              <div className="grid gap-2 border-t border-line py-7 sm:grid-cols-[1fr_2fr] sm:gap-10">
                <h3 className="font-display text-xl font-bold tracking-tight text-porcelain sm:text-2xl">
                  {service.name}
                </h3>
                <p className="max-w-prose text-base leading-relaxed text-mist sm:text-lg">
                  {service.copy}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="mt-10 text-base text-mist">
            Pricing is fixed before work starts.{" "}
            <Link
              href="/services"
              className="font-semibold text-porcelain underline decoration-accent decoration-2 underline-offset-4 transition hover:text-accent"
            >
              See services and starting prices
            </Link>
            .
          </p>
        </Reveal>
      </section>

      {/* How I work */}
      <section className="mx-auto max-w-6xl px-6 pb-24 sm:pb-32">
        <Reveal>
          <h2 className="font-display text-4xl font-extrabold tracking-tight text-porcelain sm:text-5xl">
            How I work
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-mist sm:text-lg">
            Three rules protect your business while your website changes.
          </p>
        </Reveal>
        <div className="mt-12">
          <ProcessTabs />
        </div>
      </section>

      {/* Proof band */}
      <section className="bg-[#14110C] text-[#ECECE6]">
        <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
          <Reveal>
            <blockquote className="max-w-3xl">
              <p className="font-serif text-3xl font-medium italic leading-snug sm:text-4xl">
                “Great SEO service with professional guidance and practical
                strategies to improve Google rankings. Highly recommended!”
              </p>
              <footer className="mt-7 text-sm text-[#B8B0A0]">
                Faisal Iqbal, income tax lawyer. Five stars on Google.
              </footer>
            </blockquote>
            <a
              href={site.googleProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-block text-sm font-semibold text-[#ECECE6] underline decoration-[#E4572E] decoration-2 underline-offset-8 transition hover:text-white"
            >
              Read it on Google
            </a>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <Reveal>
          <h2 className="max-w-3xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-porcelain sm:text-6xl">
            Your business next?
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-mist sm:text-lg">
            Send your website and what you sell. You&apos;ll get the top
            things holding it back, free, then a fixed quote if you want them
            fixed.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href={whatsappLink(
                "Hi Rakib, I saw your website — I want my business to grow online"
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accent px-7 py-3.5 text-sm font-bold text-night transition hover:bg-porcelain"
            >
              Chat on WhatsApp
            </a>
            <a
              href={`mailto:${site.contactEmail}`}
              className="text-sm font-semibold text-porcelain underline decoration-accent decoration-2 underline-offset-8 transition hover:text-accent"
            >
              {site.contactEmail}
            </a>
          </div>
          <p className="mt-10 flex items-center gap-2.5 text-sm text-mist">
            <span className="relative flex h-2 w-2">
              <span className="absolute h-full w-full animate-ping rounded-full bg-[#1E9E57] opacity-60" />
              <span className="h-2 w-2 rounded-full bg-[#1E9E57]" />
            </span>
            Online now. <LiveClock />.
          </p>
        </Reveal>
      </section>

      {/* Chat pill */}
      <a
        href={whatsappLink(
          "Hi Rakib, I saw your website — I want my business to grow online"
        )}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 left-5 z-40 flex items-center gap-2.5 rounded-full bg-porcelain px-4 py-2.5 text-sm font-semibold text-night shadow-2xl transition hover:bg-accent hover:text-night"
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
