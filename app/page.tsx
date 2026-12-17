import Link from "next/link";
import Reveal from "@/components/Reveal";
import { site, whatsappLink } from "@/data/site";
import type { Metadata } from "next";

// Design-direction demo (v4 "gallery"): light editorial, photography
// carries the colour, sentence-case headlines, chrome removed.
// Homepage only; tokens flip the rest of the site coherently for preview.

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  description:
    "Rakib Web Studio — websites, SEO, ads, content and video as one growth system for businesses worldwide. Websites from $800.",
};

const work = [
  {
    name: "Metro Flex Gym",
    kind: "Fitness, 13-page website",
    copy: "A complete website for a 4,200 sq ft gym in Chattogram. Membership plans, offers, schedules, gallery and payments, in English and Bangla, kept current since launch.",
    image: "/images/case-studies/metro-flex-gym.jpg",
    alt: "The cardio floor at Metro Flex Gym in Chattogram",
    href: "/work/metro-flex-gym",
    cta: "Read the case study",
    external: false,
  },
  {
    name: "YumCo",
    kind: "Cafe and bakery, ordering website",
    copy: "A full ordering website with menu, cart, checkout and customer accounts, plus a dashboard where the shop runs its orders, prices and campaigns.",
    image: "/images/case-studies/yumco.jpg",
    alt: "A tikka sandwich from the YumCo menu",
    href: "https://yumco.pages.dev",
    cta: "Visit the live site",
    external: true,
  },
  {
    name: "SlotRakho",
    kind: "Booking and queue product",
    copy: "My own booking system for salons, clinics and tutors. Customers book by QR code, walk-ins and bookings share one live queue, owners run it from a private dashboard.",
    image: "/images/case-studies/slotrakho.jpg",
    alt: "The SlotRakho wordmark",
    href: "https://slotrakho.rakibwebstudio.com",
    cta: "Visit the live site",
    external: true,
  },
  {
    name: "Rewiso",
    kind: "Spending journal app",
    copy: "A free app I founded and launched, helping people see which purchases they regret and why. Designed, built and marketed end to end.",
    image: "/images/case-studies/rewiso.jpg",
    alt: "The Rewiso app",
    href: "https://rewiso.vercel.app",
    cta: "Visit the live site",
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
        <Reveal>
          <h1 className="max-w-4xl font-display text-5xl font-extrabold leading-[1.02] tracking-tight text-porcelain sm:text-7xl lg:text-[5.5rem]">
            Everything your business needs to grow.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-mist sm:text-xl">
            I&apos;m Rakib Ahmed. I build the website, the search visibility,
            the ads and the content as one growth system, so a business gets
            found, trusted and chosen.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link
              href="/contact"
              className="bg-accent px-7 py-3.5 text-sm font-semibold text-night transition hover:bg-porcelain"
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
        </Reveal>
        <Reveal>
          <figure className="mt-14 sm:mt-20">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/case-studies/metro-flex-gym.jpg"
              alt="The cardio floor at Metro Flex Gym in Chattogram"
              className="aspect-[16/10] w-full object-cover sm:aspect-[21/10]"
            />
            <figcaption className="mt-3 text-sm text-mist">
              Metro Flex Gym, Chattogram. A 13-page website, live on its own
              domain since November 2026.
            </figcaption>
          </figure>
        </Reveal>
      </section>

      {/* Selected work */}
      <section id="work" className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <Reveal>
          <h2 className="font-display text-4xl font-extrabold tracking-tight text-porcelain sm:text-5xl">
            Selected work
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-mist sm:text-lg">
            Real businesses, real systems, live links. The full list is on the{" "}
            <Link
              href="/portfolio"
              className="font-semibold text-porcelain underline decoration-accent decoration-2 underline-offset-4 transition hover:text-accent"
            >
              portfolio page
            </Link>
            .
          </p>
        </Reveal>
        <div className="mt-16 space-y-20 sm:space-y-28">
          {work.map((item, i) => (
            <Reveal key={item.name}>
              <article className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
                <div className={i % 2 === 1 ? "md:order-2" : undefined}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <div className={i % 2 === 1 ? "md:order-1" : undefined}>
                  <p className="text-sm font-semibold text-accent">
                    {item.kind}
                  </p>
                  <h3 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-porcelain sm:text-4xl">
                    {item.name}
                  </h3>
                  <p className="mt-4 max-w-prose text-base leading-relaxed text-mist sm:text-lg">
                    {item.copy}
                  </p>
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-block text-sm font-semibold text-porcelain underline decoration-accent decoration-2 underline-offset-8 transition hover:text-accent"
                    >
                      {item.cta}
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className="mt-6 inline-block text-sm font-semibold text-porcelain underline decoration-accent decoration-2 underline-offset-8 transition hover:text-accent"
                    >
                      {item.cta}
                    </Link>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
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
              className="mt-8 inline-block text-sm font-semibold text-[#ECECE6] underline decoration-[#2E7D6B] decoration-2 underline-offset-8 transition hover:text-white"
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
            Tell me what your business needs to grow, and I&apos;ll reply with
            a fixed quote. A free 15-minute call first if you prefer to talk.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href={whatsappLink(
                "Hi Rakib, I saw your website — I want my business to grow online"
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accent px-7 py-3.5 text-sm font-semibold text-night transition hover:bg-porcelain"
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
        </Reveal>
      </section>
    </>
  );
}
