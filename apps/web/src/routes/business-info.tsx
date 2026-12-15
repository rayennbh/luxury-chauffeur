import destinationStyles from "@/destination.css?url";
import { useLocation } from "react-router";
import { PHONE_NUMBER, CONTACT_EMAIL, WHATSAPP_NUMBER, WHATSAPP_DEFAULT_MESSAGE } from "@/constants/site";
import { telHref, whatsappUrl } from "@/lib/contact-links";
import { seo, type SeoArgs } from "@/lib/seo";
import { organizationSchema } from "@/lib/business-schema";
import { businessDescription, businessPages, destinationPages, publicPagePath } from "@/data/public-pages";

const pageCopy = {
  "/about": {
    heading: businessPages[0].title,
    searchTitle: "About Luxury Chauffeur | Destinations & Chauffeur Services",
    searchDescription: "Explore the destinations served by Luxury Chauffeur on the French Riviera and in Courchevel, and see how itineraries, vehicle availability and quotes are confirmed.",
    description: businessDescription,
  },
  "/contact": {
    heading: businessPages[1].title,
    searchTitle: "Contact Luxury Chauffeur | Quotes & Booking Enquiries",
    searchDescription: "Send your pickup, destination and travel date by WhatsApp or email. Contact Luxury Chauffeur about a private transfer, hourly hire or changes to an existing enquiry.",
    description: "Contact Luxury Chauffeur about a transfer, hourly service or an existing quote request.",
  },
  "/terms": {
    heading: businessPages[2].title,
    searchTitle: "Booking Terms & Privacy | Luxury Chauffeur",
    searchDescription: "Read how chauffeur quotes and bookings are confirmed, what to discuss about waiting or cancellations, and how contact and itinerary details are handled.",
    description: "How to request a chauffeur, what is confirmed separately and how your quote request is handled.",
  },
};

function getPage(pathname: string) {
  const path = publicPagePath(pathname);
  if (!path || !Object.hasOwn(pageCopy, path)) throw new Response("Not found", { status: 404 });
  return { path, page: pageCopy[path as keyof typeof pageCopy] };
}

export const links = () => [
  { rel: "stylesheet", href: destinationStyles },
];

export function meta(args: SeoArgs) {
  const { path, page } = getPage(args.location.pathname);
  return seo(args, {
    title: page.searchTitle,
    description: page.searchDescription,
    path,
    jsonLd: organizationSchema(args),
  });
}

function About() {
  return (
    <>
      <h2>Where we drive</h2>
      <p>Plan a private airport transfer, a point-to-point journey or an hourly chauffeur service.</p>
      <ul>{destinationPages.map(page => <li key={page.path}><a className="destination-text-link" href={page.path}>{page.title}</a></li>)}</ul>
      <h2>How quotes work</h2>
      <p>Share your travel date, pickup and drop-off points, passenger count and luggage. For hourly service, include the stops you want to make.</p>
      <p>We confirm availability, the vehicle, pickup details and the final fare separately. You can send your itinerary through the quote form or contact us on WhatsApp.</p>
      <p><a className="destination-text-link" href="/terms">Read the booking terms</a></p>
    </>
  );
}

function Contact() {
  return (
    <>
      <h2>Transfers and existing enquiries</h2>
      <p>For a quote, include your pickup and drop-off locations, date, time, passenger count and luggage. If you already have a quote, reply to the original email with any changes.</p>
      <p>
        <a className="destination-text-link" href={telHref(PHONE_NUMBER)}>
          <span>Call us</span> <bdi dir="ltr">{PHONE_NUMBER}</bdi>
        </a>
      </p>
      <p>
        <a className="destination-text-link" href={whatsappUrl({ phone: WHATSAPP_NUMBER, text: WHATSAPP_DEFAULT_MESSAGE })}>
          WhatsApp <bdi dir="ltr">{WHATSAPP_NUMBER}</bdi>
        </a>
      </p>
    </>
  );
}

function Terms() {
  return (
    <>
      <h2>Quote and booking confirmation</h2>
      <p>Submitting a request does not confirm a booking. The team confirms availability, the final fare, vehicle and pickup details separately. Ask the team to confirm any waiting, changes or cancellation arrangements before accepting your quote.</p>
      <p>Vehicle photos are indicative. Tell us about large bags, child seats or any accessibility needs so we can discuss a suitable vehicle.</p>
      <h2 id="privacy">Privacy notice for quote enquiries</h2>
      <p>Your submitted itinerary, contact details and special requests are sent through FormSubmit to deliver the enquiry by email. The website does not store those requests in its application database. The team uses your details to respond and arrange your journey.</p>
      <p>The booking form can suggest addresses using Photon, an OpenStreetMap-based geocoding service. Search terms entered in those address fields are sent to that service to return suggestions. The browser also saves your language and cookie preferences.</p>
      <p><a className="destination-text-link" href="/contact">Contact us with privacy questions or requests about your information.</a></p>
    </>
  );
}

export default function BusinessInfo() {
  const { pathname } = useLocation();
  const { page } = getPage(pathname);
  return (
    <main id="main-content" className="destination-page">
      <section className="destination-hero">
        <div className="destination-container">
          <h1>{page.heading}</h1>
          <p>{page.description}</p>
        </div>
      </section>
      <section className="destination-section destination-container">
        {page === pageCopy["/about"] && <About />}
        {page === pageCopy["/contact"] && <Contact />}
        {page === pageCopy["/terms"] && <Terms />}
        <p><a className="destination-text-link" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
        <p><a className="destination-text-link" href="/#booking">Request a quote</a></p>
      </section>
    </main>
  );
}
