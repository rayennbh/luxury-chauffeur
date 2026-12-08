import type { Route } from "./+types/home";
import { absoluteUrl, seo, siteOriginFrom } from "@/lib/seo";
import { organizationId, organizationSchema, serviceSchema } from "@/lib/business-schema";
import { businessDescription, businessName, serviceAreas } from "@/data/public-pages";

import { Hero } from "@/components/home/hero";
import headlineFont from "@/assets/fonts/playfair-display-latin-normal.woff2?url";


export const links: Route.LinksFunction = () => [
  {
    rel: "preload",
    as: "image",
    href: "/images/home/hero-mobile.webp",
    media: "(width < 768px)",
    fetchPriority: "high",
  },
  {
    rel: "preload",
    as: "image",
    href: "/images/home/hero-desktop.webp",
    media: "(width >= 768px)",
    fetchPriority: "high",
  },
  {
    rel: "preload",
    as: "font",
    type: "font/woff2",
    href: headlineFont,
    crossOrigin: "anonymous",
  },
];

export function meta({ matches, location }: Route.MetaArgs) {
  const args = { matches, location };
  const origin = siteOriginFrom(matches);
  return seo(
    args,
    {
      title: "Luxury Chauffeur on the French Riviera & in the Alps",
      description:
        "Plan airport transfers and hourly chauffeur hire on the French Riviera or in Courchevel. Choose a destination and discuss your itinerary and fare with your driver.",
      jsonLd: [
        organizationSchema(args),
        {
          "@context": "https://schema.org",
          "@type": "WebSite",
          "@id": absoluteUrl(origin, "/#website"),
          url: absoluteUrl(origin, "/"),
          name: businessName,
          inLanguage: "en",
          publisher: { "@id": organizationId(origin) },
        },
        serviceSchema(args, "Private chauffeur services", businessDescription, serviceAreas),
      ],
    },
  );
}

export default function HomePage() {
  return <Hero />;
}
