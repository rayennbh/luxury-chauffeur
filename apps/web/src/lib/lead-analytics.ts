import { CookieConsentCategory, isConsentGranted } from "@/lib/cookie-consent";

export function trackLeadEvent(event: "generate_lead" | "whatsapp_click") {
  if (!isConsentGranted(CookieConsentCategory.Analytics)) return;

  const { gtag, location } = window as Window & {
    gtag?: (command: "event", name: typeof event, params: { page_location: string }) => void;
  };
  gtag?.("event", event, { page_location: location.origin + location.pathname });
}
