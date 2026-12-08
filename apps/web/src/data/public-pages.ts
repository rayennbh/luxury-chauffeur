import { NICE_AIRPORT_TO_CANNES_PATH, NICE_AIRPORT_TO_CANNES_TITLE } from "@/constants/transfer-routes";
import { airportTransfers } from "@/data/airport-transfers";

export const businessName = "Luxury Chauffeur";
export const businessDescription = "Private chauffeur services, airport transfers and hourly hire on the French Riviera and in the Alps.";
export const serviceAreas = ["Nice", "Cannes", "Monaco", "Saint-Tropez", "Courchevel"];

export const businessPages = [
  { path: "/about", title: "About Luxury Chauffeur" },
  { path: "/contact", title: "Contact Luxury Chauffeur" },
  { path: "/terms", title: "Booking terms and privacy" },
];

export const destinationPages = serviceAreas.map(name => ({
  name,
  path: `/${name.toLowerCase()}`,
  title: `Private chauffeur in ${name}`,
}));

export const transferPages = [
  { path: NICE_AIRPORT_TO_CANNES_PATH, title: NICE_AIRPORT_TO_CANNES_TITLE, destinationPath: "/cannes" },
  ...airportTransfers.map(({ slug, title, destinationPath }) => ({ path: `/${slug}`, title, destinationPath })),
];

export const publicPages = [
  { path: "/", title: businessName },
  ...destinationPages,
  ...transferPages,
  ...businessPages,
];

const publicPagePaths = new Set(publicPages.map(({ path }) => path));

export function publicPagePath(pathname: string): string | undefined {
  const normalized = pathname.replace(/\/+$/, "").toLowerCase() || "/";
  return publicPagePaths.has(normalized) ? normalized : undefined;
}
