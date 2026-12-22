import type { Metadata } from "next";
import AgencyListicle, { type Agency } from "@/components/AgencyListicle";

export const metadata: Metadata = {
  alternates: {
    canonical: "/best-digital-marketing-agency-in-bangladesh",
  },
  title: "10 Best Digital Marketing Agencies in Bangladesh (2027)",
  description:
    "The best digital marketing agencies in Bangladesh compared with public data: reviews, team size, pricing and specialty, plus how to choose without getting burned.",
  openGraph: {
    title: "10 Best Digital Marketing Agencies in Bangladesh (2027)",
    description:
      "Compared with public data: reviews, pricing, specialty, and the honest slot for small businesses.",
    images: [{ url: "/images/case-studies/metro-flex-gym.jpg" }],
  },
};

const agencies: Agency[] = [
  {
    name: "Analyzen",
    bestFor: "Large brands, integrated campaigns",
    base: "Gulshan, Dhaka",
    proof: "Running since 2008, BASIS National ICT Awards",
    watchOut: "Built for large budgets; small businesses can get lost in the machine.",
    detail:
      "One of the oldest and largest digital agencies in the country, combining advertising, technology and media under one roof. If you are a large brand running national campaigns, Analyzen is the safe, established choice.",
  },
  {
    name: "Magnito Digital",
    bestFor: "Award-level creative campaigns",
    base: "Dhaka",
    proof: "Digital Agency of the Year 2015, running since 2013",
    watchOut: "Creative-first; ask how campaign success is measured in sales, not awards.",
    detail:
      "Known for brand campaigns, social and content work for major Bangladeshi brands. Strong when the brief is creative impact at scale.",
  },
  {
    name: "GEEKY Social",
    bestFor: "Performance ads and media buying",
    base: "Niketon, Gulshan, Dhaka",
    proof: "4.9 from 16 Clutch reviews, running since 2015",
    watchOut: "Small public review sample for its size; confirm account staffing.",
    detail:
      "A performance-led agency across Meta, Google and TikTok ads, SEO, social and video. A strong pick when paid media results are the priority.",
  },
  {
    name: "VISER X",
    bestFor: "SEO at scale, deepest review record",
    base: "Uttara, Dhaka",
    proof: "5.0 from 50 Clutch reviews, the largest count in Bangladesh",
    watchOut: "SEO-led; check creative and video depth if you need those too.",
    detail:
      "The most-reviewed Bangladeshi agency on Clutch, centred on SEO with web and software capability. Publishes Taka pricing for some services, which is rarer than it should be.",
  },
  {
    name: "Notionhive",
    bestFor: "Websites, UX and SEO with public prices",
    base: "Uttara, Dhaka",
    proof: "4.8 from 19 Clutch reviews, 50–249 employees",
    watchOut: "Bigger team means bigger minimums; SEO listed from $400 a month.",
    detail:
      "Web development, UI/UX and SEO for established organisations, with projects across eight countries and openly published starting prices.",
  },
  {
    name: "Bizcope",
    bestFor: "SEO judged on revenue",
    base: "Dhaka",
    proof: "5.0 from 15 Clutch reviews",
    watchOut: "Ask for the timeline behind any traffic-lift claim.",
    detail:
      "An SEO-heavy agency that positions around revenue rather than rankings alone. Worth shortlisting when organic growth is the main channel.",
  },
  {
    name: "Ngital",
    bestFor: "Lead generation, full-service scale",
    base: "Banani, Dhaka",
    proof: "5.0 from 7 Clutch reviews, 65+ specialists listed",
    watchOut: "Confirm who actually runs your account day to day.",
    detail:
      "Social, Google Ads and lead generation at scale, with strength in real estate, finance and B2B.",
  },
  {
    name: "Red Sparrow Digital",
    bestFor: "Full-service for growing SMEs",
    base: "Banani and Niketan, Dhaka",
    proof: "5.0 from 19 Clutch reviews, running since 2019",
    watchOut: "Editorial rankings are not audits; check references in your industry.",
    detail:
      "Social, SEO, media buying, web and PR in one team, with recognised client logos. A common shortlist pick for mid-size businesses.",
  },
  {
    name: "WebAble Digital",
    bestFor: "Impact and development-sector communications",
    base: "Dhaka",
    proof: "Digital Agency of the Year 2017",
    watchOut: "Specialist in social-impact work; not the default pick for e-commerce.",
    detail:
      "The go-to name for NGOs and development projects that need campaigns with social impact at the centre.",
  },
  {
    name: "Rakib Web Studio",
    bestFor: "Small businesses, gyms, cafes and salons",
    base: "Chattogram, working worldwide",
    proof: "5.0 on Google, live ordering and booking systems shipped",
    watchOut: "One person, not a 50-person team. That is the point, and the limit.",
    detail:
      "Our slot, stated plainly: if you run a gym, cafe, salon, clinic or local shop, you do not need a 50-person agency. You need one accountable partner who builds the whole system (website, search, ads, content, ordering or booking) and answers for the numbers. Fixed written quotes, preview before anything goes live, websites from $800.",
    self: true,
  },
];

export default function Page() {
  return (
    <AgencyListicle
      eyebrow="Agency guide"
      title="10 best digital marketing agencies in Bangladesh"
      intro="Dhaka alone has hundreds of agencies and almost every one calls itself the best. This guide compares ten worth shortlisting, each with a different strength, using public data you can check yourself: reviews, team size, pricing and specialty."
      quickAnswer="The best digital marketing agency in Bangladesh depends on your goal. For large brand campaigns, Analyzen and Magnito. For performance ads, GEEKY Social. For SEO at scale, VISER X. For websites and UX, Notionhive. And for small businesses that want one accountable partner instead of an account manager, Rakib Web Studio."
      agencies={agencies}
      pricing={[
        "Most Bangladeshi agencies do not publish prices. From public listings and pricing guides checked in December 2026: small businesses typically pay ৳10,000 to ৳20,000 a month for basic social media management, SEO commonly starts around ৳20,000 to ৳30,000 a month, and full-service retainers run ৳20,000 to ৳2,00,000 a month depending on scope. Ad spend is billed separately.",
        "Hourly rates on Clutch mostly sit under $25 to $49, with premium firms at $50 to $99. Rakib Web Studio publishes its starting points: websites from $800, growth work from $300 a month, ongoing care from $100 a month, fixed in writing before work starts.",
      ]}
      faqs={[
        {
          q: "Which is the best digital marketing agency in Bangladesh?",
          a: "It depends on the job. Analyzen and Magnito lead for large brand campaigns, GEEKY Social for performance ads, VISER X for SEO at scale, Notionhive for websites and UX, and Rakib Web Studio for small businesses that want one accountable partner. Send three of them the same one-page brief and compare the replies.",
        },
        {
          q: "How much does a digital marketing agency cost in Bangladesh?",
          a: "Basic social media management runs about ৳10,000 to ৳20,000 a month, SEO commonly ৳20,000 to ৳30,000 a month, and full-service retainers ৳20,000 to ৳2,00,000 a month depending on scope, plus ad spend. Websites from Rakib Web Studio start at $800 fixed.",
        },
        {
          q: "Do I need a Dhaka agency if my business is elsewhere?",
          a: "No. Most agency work is delivered remotely. What matters is whether they understand your customers and answer for results, not which city their office is in. Rakib Web Studio is based in Chattogram and works with businesses worldwide.",
        },
        {
          q: "What should I check before signing with an agency?",
          a: "Two client references in your industry, who will actually run your account, a fixed written quote, a preview before anything goes live, and ownership of your domain, ad accounts and analytics from day one.",
        },
      ]}
      schemaName="10 Best Digital Marketing Agencies in Bangladesh"
      schemaUrl="https://rakibwebstudio.com/best-digital-marketing-agency-in-bangladesh"
    />
  );
}
