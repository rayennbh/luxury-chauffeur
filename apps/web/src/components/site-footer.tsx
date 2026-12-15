import { ArrowUpRight, MessageCircle } from "lucide-react";
import { useLocation } from "react-router";
import { businessPages, destinationPages, publicPagePath, transferPages } from "@/data/public-pages";
import { BusinessLinks } from "@/components/business-links";
import { LuxrideBrand } from "@/components/site-header";
import { openCookiePreferences } from "@/lib/cookie-consent";
import { whatsappUrl } from "@/lib/contact-links";
import { WHATSAPP_NUMBER, WHATSAPP_DEFAULT_MESSAGE } from "@/constants/site";

function PageTrail() {
  const path = publicPagePath(useLocation().pathname);
  const transfer = transferPages.find(page => page.path === path);
  const destination = destinationPages.find(page => page.path === (transfer?.destinationPath ?? path));
  const business = businessPages.find(page => page.path === path);
  if (!transfer && !destination && !business) return null;

  const items = [{ path: "/", title: "Home" }];
  if (destination) items.push({ path: destination.path, title: destination.name });
  if (transfer) items.push(transfer);
  if (business) items.push(business);

  return (
    <nav aria-label="Breadcrumb">
      <ol className="footer-trail" itemScope itemType="https://schema.org/BreadcrumbList">
        {items.map(({ path: href, title }, index) => (
          <li key={href} itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
            {index > 0 && <span aria-hidden="true"> / </span>}
            {index === items.length - 1
              ? <span aria-current="page" itemProp="name">{title}</span>
              : <a href={href} itemProp="item"><span itemProp="name">{title}</span></a>}
            <meta itemProp="position" content={String(index + 1)} />
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <PageTrail />
      <div className="footer-main">
        <LuxrideBrand />
        <p>Your Riviera journey starts with a conversation.</p>
        <div className="footer-contact">
          <a href="/#contact" className="text-link">
            Let us plan your journey <ArrowUpRight size={18} />
          </a>
          <a
            className="text-link footer-whatsapp"
            href={whatsappUrl({
              phone: WHATSAPP_NUMBER,
              text: WHATSAPP_DEFAULT_MESSAGE,
            })}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={18} /> WhatsApp
          </a>
        </div>
      </div>
      <nav className="footer-destinations" aria-label="Chauffeur destinations">
        {destinationPages.map(({ path, name }) => (
          <a key={path} href={path}>{name}</a>
        ))}
      </nav>
      <BusinessLinks />
      <div className="footer-bottom">
        <span>© 2026 Luxury Chauffeur · FRENCH RIVIERA</span>
        <nav aria-label="Footer links">
          <a href="/#services">Services</a>
          <a href="/#reservations">Appointment</a>
          <a href="/#vehicules">Fleet</a>
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
          <a href="/terms">Terms &amp; Privacy</a>
          <button onClick={openCookiePreferences}>Cookie preferences</button>
        </nav>
      </div>
    </footer>
  );
}