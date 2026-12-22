import type { Metadata } from "next";
import AgencyLanding from "@/components/AgencyLanding";

export const metadata: Metadata = {
  alternates: { canonical: "/digital-marketing-agency-in-bangladesh" },
  title: "Digital Marketing Agency in Bangladesh | Rakib Web Studio",
  description:
    "Rakib Web Studio is a digital marketing agency in Bangladesh for small businesses: websites, SEO, ads and content as one growth system. Published prices, free audit.",
  openGraph: {
    title: "Digital Marketing Agency in Bangladesh | Rakib Web Studio",
    description:
      "Websites, SEO, ads and content as one growth system for Bangladeshi small businesses. Published prices, free audit.",
    images: [{ url: "/images/case-studies/metro-flex-gym.jpg" }],
  },
};

export default function Page() {
  return (
    <AgencyLanding
      place="Bangladesh"
      title="A digital marketing agency in Bangladesh, built for small businesses"
      intro="Rakib Web Studio helps Bangladeshi gyms, cafes, salons, clinics and shops get found, get enquiries and get orders. Website, search, ads and content run as one growth system, by one accountable partner, at published prices."
      localAngle="Based in Chattogram, working with businesses across Bangladesh and worldwide. Everything is delivered remotely with fixed written quotes and a preview before anything goes live."
      schemaUrl="https://rakibwebstudio.com/digital-marketing-agency-in-bangladesh"
      guideHref="/best-digital-marketing-agency-in-bangladesh"
      guideLabel="Compare the best agencies in Bangladesh"
      faqs={[
        {
          q: "What does Rakib Web Studio do?",
          a: "Business growth as one system: websites that sell, SEO and Google visibility, ads with proper tracking, social and video content, conversion fixes and ongoing care. Built for small businesses, gyms, cafes, salons, clinics and shops.",
        },
        {
          q: "How much does it cost?",
          a: "Websites from $800, growth work from $300 a month, ongoing care from $100 a month. Every quote is fixed in writing before work starts, with a preview before anything goes live.",
        },
        {
          q: "Where in Bangladesh do you work?",
          a: "Based in Chattogram and working remotely with businesses across Bangladesh, including Dhaka, plus international clients. Location matters less than understanding your customers and answering for results.",
        },
        {
          q: "How do I start?",
          a: "With the free audit. Send your website and the one number that matters (orders, bookings or enquiries) and you get the top fixes, checked by hand, with no obligation.",
        },
      ]}
    />
  );
}
