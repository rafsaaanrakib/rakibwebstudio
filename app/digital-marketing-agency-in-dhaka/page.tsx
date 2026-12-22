import type { Metadata } from "next";
import AgencyLanding from "@/components/AgencyLanding";

export const metadata: Metadata = {
  alternates: { canonical: "/digital-marketing-agency-in-dhaka" },
  title: "Digital Marketing Agency in Dhaka | Rakib Web Studio",
  description:
    "Rakib Web Studio serves Dhaka small businesses with websites, SEO, ads and content as one growth system. Published prices, fixed quotes, free audit.",
  openGraph: {
    title: "Digital Marketing Agency in Dhaka | Rakib Web Studio",
    description:
      "Websites, SEO, ads and content as one growth system for Dhaka small businesses. Published prices, free audit.",
    images: [{ url: "/images/case-studies/metro-flex-gym.jpg" }],
  },
};

export default function Page() {
  return (
    <AgencyLanding
      place="Dhaka"
      title="A digital marketing agency for Dhaka small businesses"
      intro="Most Dhaka agencies are built for brands with marketing departments. Rakib Web Studio is built for the gym, cafe, salon, clinic or shop that needs customers, not account managers: website, search, ads and content as one growth system, at published prices."
      localAngle="Serving Dhaka businesses remotely now, and moving to Dhaka in January 2027. Fixed written quotes, a preview before anything goes live, and one person who answers for the numbers."
      schemaUrl="https://rakibwebstudio.com/digital-marketing-agency-in-dhaka"
      guideHref="/best-digital-marketing-agency-in-dhaka"
      guideLabel="Compare the best agencies in Dhaka"
      faqs={[
        {
          q: "Are you based in Dhaka?",
          a: "Rakib Web Studio serves Dhaka businesses remotely now and is moving to Dhaka in January 2027. Work is delivered online with fixed written quotes and previews before anything goes live, so your location is never a blocker.",
        },
        {
          q: "What does Rakib Web Studio do?",
          a: "Business growth as one system: websites that sell, SEO and Google visibility, ads with proper tracking, social and video content, conversion fixes and ongoing care. Built for small businesses, gyms, cafes, salons, clinics and shops.",
        },
        {
          q: "How much does it cost?",
          a: "Websites from $800, growth work from $300 a month, ongoing care from $100 a month. Every quote is fixed in writing before work starts.",
        },
        {
          q: "How do I start?",
          a: "With the free audit. Send your website and the one number that matters (orders, bookings or enquiries) and you get the top fixes, checked by hand, with no obligation.",
        },
      ]}
    />
  );
}
