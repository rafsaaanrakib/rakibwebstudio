import type { Metadata } from "next";
import AgencyListicle, { type Agency } from "@/components/AgencyListicle";

export const metadata: Metadata = {
  alternates: {
    canonical: "/best-digital-marketing-agency-in-dhaka",
  },
  title: "7 Best Digital Marketing Agencies in Dhaka (2027)",
  description:
    "The best digital marketing agencies in Dhaka ranked by proof, not promises: public reviews, pricing, specialty, and the honest option for small businesses.",
  openGraph: {
    title: "7 Best Digital Marketing Agencies in Dhaka (2027)",
    description:
      "Ranked by public proof: reviews, pricing, specialty, and who each agency is actually best for.",
    images: [{ url: "/images/case-studies/metro-flex-gym.jpg" }],
  },
};

const agencies: Agency[] = [
  {
    name: "GEEKY Social",
    bestFor: "Performance ads and media buying",
    base: "Niketon, Gulshan 1",
    proof: "4.9 from 16 Clutch reviews, running since 2015",
    watchOut: "Small public review sample for its size; confirm account staffing.",
    detail:
      "Meta, Google and TikTok ads, SEO, social and video from one Dhaka team. The strongest local pick when paid media proof matters most.",
  },
  {
    name: "VISER X",
    bestFor: "SEO at scale, deepest review record",
    base: "Uttara",
    proof: "5.0 from 50 Clutch reviews, the largest count in Bangladesh",
    watchOut: "SEO-led; check creative depth if you need video too.",
    detail:
      "Dhaka's most-reviewed agency on Clutch, centred on SEO with development capability and some published Taka pricing.",
  },
  {
    name: "Notionhive",
    bestFor: "Websites, UX and SEO with public prices",
    base: "Uttara",
    proof: "4.8 from 19 Clutch reviews, 50–249 employees",
    watchOut: "Bigger team, bigger minimums; SEO listed from $400 a month.",
    detail:
      "Polished web, UX and SEO for established organisations, with starting prices published openly.",
  },
  {
    name: "Bizcope",
    bestFor: "SEO judged on revenue",
    base: "Gopibag",
    proof: "5.0 from 15 Clutch reviews",
    watchOut: "Ask for the timeline behind any traffic-lift claim.",
    detail:
      "An SEO-heavy Dhaka agency that positions around sales, not rankings alone.",
  },
  {
    name: "Ngital",
    bestFor: "Lead generation, full-service scale",
    base: "Banani",
    proof: "5.0 from 7 Clutch reviews, 65+ specialists listed",
    watchOut: "Confirm who runs your account day to day.",
    detail:
      "Social, Google Ads and lead generation at scale, with strength in real estate, finance and B2B.",
  },
  {
    name: "Red Sparrow Digital",
    bestFor: "Full-service for growing SMEs",
    base: "Banani and Niketan",
    proof: "5.0 from 19 Clutch reviews, running since 2019",
    watchOut: "Check references in your industry before signing.",
    detail:
      "Social, SEO, media buying, web and PR in one team, a common shortlist pick for Dhaka SMEs.",
  },
  {
    name: "Rakib Web Studio",
    bestFor: "Small businesses, gyms, cafes and salons",
    base: "Serving Dhaka, based in Chattogram",
    proof: "5.0 on Google, live ordering and booking systems shipped",
    watchOut: "One person, not a Dhaka office tower. Remote-first, moving to Dhaka in January 2027.",
    detail:
      "Our slot, stated plainly: most Dhaka agencies are built for brands with marketing departments. If you run a gym, cafe, salon, clinic or shop, you need one accountable partner who builds the whole system (website, search, ads, content, ordering or booking) and answers for the numbers. Fixed written quotes, preview before anything goes live, websites from $800.",
    self: true,
  },
];

export default function Page() {
  return (
    <AgencyListicle
      eyebrow="Agency guide"
      title="7 best digital marketing agencies in Dhaka"
      intro="Dhaka has hundreds of agencies and almost every one calls itself the best. This guide ranks seven worth shortlisting by public proof (reviews, pricing, specialty), not promises, and says plainly who each one is actually for."
      quickAnswer="The best digital marketing agency in Dhaka depends on your bottleneck. GEEKY Social for performance ads, VISER X for SEO at scale, Notionhive for websites and UX, Ngital for lead generation at scale. For a small business that wants one accountable partner instead of an account manager, Rakib Web Studio."
      agencies={agencies}
      pricing={[
        "Dhaka agency pricing, from public listings checked in December 2026: basic social media management about ৳10,000 to ৳20,000 a month, SEO commonly ৳20,000 to ৳30,000 a month, full-service retainers ৳20,000 to ৳2,00,000 a month depending on scope, plus ad spend. Directory rankings often reflect paid placement, so ask every shortlisted agency for two client references in your industry.",
        "Rakib Web Studio publishes its starting points: websites from $800, growth work from $300 a month, ongoing care from $100 a month, fixed in writing before work starts.",
      ]}
      faqs={[
        {
          q: "Which is the best digital marketing agency in Dhaka?",
          a: "It depends on the job. GEEKY Social leads for performance ads, VISER X for SEO, Notionhive for websites and UX, Ngital for lead generation at scale, and Rakib Web Studio for small businesses that want one accountable partner. Send three the same one-page brief and compare replies.",
        },
        {
          q: "How much do Dhaka digital marketing agencies charge?",
          a: "Basic social media management runs about ৳10,000 to ৳20,000 a month, SEO ৳20,000 to ৳30,000 a month, and full-service retainers ৳20,000 to ৳2,00,000 a month plus ad spend. Websites from Rakib Web Studio start at $800 fixed.",
        },
        {
          q: "Does my agency need to be in Dhaka?",
          a: "No. Agency work is delivered remotely; what matters is understanding your customers and answering for results. Rakib Web Studio serves Dhaka businesses from Chattogram and is moving to Dhaka in January 2027.",
        },
        {
          q: "What should I check before signing?",
          a: "Two client references in your industry, who runs your account by name, a fixed written quote, a preview before anything goes live, and ownership of your domain, ad accounts and analytics from day one.",
        },
      ]}
      schemaName="7 Best Digital Marketing Agencies in Dhaka"
      schemaUrl="https://rakibwebstudio.com/best-digital-marketing-agency-in-dhaka"
    />
  );
}
