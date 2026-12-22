import Link from "next/link";
import SubscribeForm from "@/components/SubscribeForm";
import { site, whatsappLink } from "@/data/site";

const socials = [
  { label: "Instagram", href: site.instagram },
  { label: "TikTok", href: site.tiktok },
  { label: "Facebook", href: site.facebook },
  { label: "X", href: site.x },
  { label: "LinkedIn", href: site.linkedin },
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-6xl px-6 pb-10 pt-16">
        <div className="pb-16 sm:pb-20">
          <p className="font-display text-5xl font-extrabold leading-[1.02] tracking-tight text-porcelain sm:text-7xl">
            Have a project
            <br />
            in mind?
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link
              href="/free-audit"
              className="rounded-full bg-accent px-7 py-3.5 text-sm font-bold text-night transition hover:bg-porcelain"
            >
              Start with a free audit
            </Link>
            <a
              href={`mailto:${site.contactEmail}`}
              className="text-sm font-semibold text-porcelain underline decoration-accent decoration-2 underline-offset-8 transition hover:text-accent"
            >
              {site.contactEmail}
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-8 border-t border-line pt-14">
          <div>
            <p className="font-display text-4xl font-extrabold leading-none tracking-tight text-porcelain sm:text-5xl">
              Rakib<span className="text-signal">.</span>
            </p>
            <p className="mt-3 text-sm font-semibold text-mist">
              Web studio, business growth partner
            </p>
          </div>
          <p className="flex items-center gap-2.5 text-sm font-semibold text-mist">
            <span className="relative flex h-2 w-2">
              <span className="absolute h-full w-full animate-ping rounded-full bg-signal opacity-60" />
              <span className="h-2 w-2 rounded-full bg-signal" />
            </span>
            Working with clients worldwide
          </p>
        </div>

        <div className="mt-14 grid items-end gap-8 border-t border-line pt-10 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold text-porcelain">
              The newsletter
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-mist">
              One email whenever a new post goes live — the systems that turn
              visitors into customers. Subscribe and the first email brings the
              free <Link href="/checklist" className="font-medium text-porcelain underline decoration-porcelain/40 underline-offset-4 hover:decoration-signal">5 Leaks checklist</Link>.
            </p>
          </div>
          <SubscribeForm source="footer" />
        </div>

        <div className="mt-14 grid gap-10 border-t border-line pt-10 sm:grid-cols-3">
          <div className="flex flex-col gap-2.5 text-sm text-mist">
            <p className="mb-1 text-sm font-semibold text-porcelain">Contact</p>
            <a href={`mailto:${site.contactEmail}`} className="break-words hover:text-porcelain">{site.contactEmail}</a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-porcelain">
              WhatsApp {site.whatsappDisplay}
            </a>
            <a href={site.googleProfile} target="_blank" rel="noopener noreferrer" className="hover:text-porcelain">
              Google profile &amp; reviews
            </a>
          </div>
          <div className="flex flex-col gap-2.5 text-sm text-mist">
            <p className="mb-1 text-sm font-semibold text-porcelain">Follow</p>
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-porcelain">
                {s.label}
              </a>
            ))}
          </div>
          <div className="flex flex-col gap-2.5 text-sm text-mist">
            <p className="mb-1 text-sm font-semibold text-porcelain">Explore</p>
            <Link href="/free-audit" className="hover:text-porcelain">Free audit</Link>
            <Link href="/services" className="hover:text-porcelain">Services</Link>
            <Link href="/platform" className="hover:text-porcelain">Platform</Link>
            <Link href="/work" className="hover:text-porcelain">Work</Link>
            <Link href="/portfolio" className="hover:text-porcelain">Portfolio</Link>
            <Link href="/tools" className="hover:text-porcelain">Free Tools</Link>
            <Link href="/blog" className="hover:text-porcelain">Blog</Link>
            <Link href="/ebook" className="hover:text-porcelain">The Book — $11.99</Link>
            <Link href="/newsletter" className="hover:text-porcelain">Newsletter</Link>
            <Link href="/reviews" className="hover:text-porcelain">Reviews</Link>
            <Link href="/best-digital-marketing-agency-in-bangladesh" className="hover:text-porcelain">Best agencies in Bangladesh</Link>
            <Link href="/best-digital-marketing-agency-in-dhaka" className="hover:text-porcelain">Best agencies in Dhaka</Link>
            <Link href="/privacy" className="hover:text-porcelain">Privacy</Link>
            <Link href="/terms" className="hover:text-porcelain">Terms</Link>
          </div>
        </div>

        <p className="mt-14 border-t border-line pt-5 text-sm font-semibold text-mist/70">
          {`© ${new Date().getFullYear()} Rakib Web Studio, Rakib Ahmed. Based in ${site.location}, working worldwide.`}
        </p>
      </div>
    </footer>
  );
}
