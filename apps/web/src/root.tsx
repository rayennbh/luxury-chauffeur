import { useEffect } from "react";
import {
  data,
  useLoaderData,
  useLocation,
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";
import type { Route } from "./+types/root";
import stylesheet from "@/index.css?url";
import { readLanguageSettings } from "@/i18n/languages.server";
import { SiteLanguageProvider } from "@/i18n/site-language";
import { siteOrigin } from "@/lib/site-origin.server";
import { businessProfiles } from "@/lib/business-profiles.server";
import { HorizonsPreviewScripts } from "./horizons-preview-scripts";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { CookieBanner } from "@/components/cookie-banner";
import { MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/lib/contact-links";
import { trackLeadEvent } from "@/lib/lead-analytics";
import { WHATSAPP_NUMBER, WHATSAPP_DEFAULT_MESSAGE } from "@/constants/site";

export const links: Route.LinksFunction = () => [
  { rel: "stylesheet", href: stylesheet },
  { rel: "icon", type: "image/svg+xml", sizes: "any", href: "/favicon.svg" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
];

/**
 * Publishes the site's public origin, which `seo()` reads to build canonical and
 * `og:url` tags, and advertises the sitemap to crawlers that read response
 * headers rather than HTML.
 *
 * A `meta` export can only reach server data through `matches`, and the `headers`
 * export cannot see loader data at all, so both have to travel this way.
 */
export function loader({ request }: Route.LoaderArgs) {
  const origin = siteOrigin(request);

  return data(
    { origin, languages: readLanguageSettings(), businessProfiles: businessProfiles() },
    {
      headers: {
        Link: `<${origin}/sitemap.xml>; rel="sitemap"; type="application/xml"`,
      },
    },
  );
}

/**
 * A page route that exports `headers` replaces this one, so merge `parentHeaders`
 * there rather than returning only that route's own headers.
 */
export function headers({ loaderHeaders }: Route.HeadersArgs) {
  return loaderHeaders;
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning absorbs attributes injected by browser extensions
    // and theme scripts before hydration; attribute-only, one element deep. Keep both.
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
        <HorizonsPreviewScripts />
      </head>
      <body suppressHydrationWarning>
        <div id="root">{children}</div>
        <CookieBanner />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  const isHome = useLocation().pathname === "/";
  const { languages } = useLoaderData<typeof loader>();

  useEffect(() => {
    const trackWhatsApp = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (link?.hostname === "wa.me") trackLeadEvent("whatsapp_click");
    };

    document.addEventListener("click", trackWhatsApp);
    return () => document.removeEventListener("click", trackWhatsApp);
  }, []);

  return (
    <SiteLanguageProvider settings={languages}>
      {!isHome && (
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
      )}

      {!isHome && <SiteHeader />}

      <Outlet />

      {!isHome && <SiteFooter />}

      <a
        className="whatsapp-floating"
        href={whatsappUrl({
          phone: WHATSAPP_NUMBER,
          text: WHATSAPP_DEFAULT_MESSAGE,
        })}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact us on WhatsApp — opens in a new tab"
      >
        <MessageCircle size={25} aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </SiteLanguageProvider>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Something went wrong";
  let details = "Please try again in a few moments.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "This page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main>
      <h1>{message}</h1>
      <p>{details}</p>
      {stack ? (
        <pre>
          <code>{stack}</code>
        </pre>
      ) : null}
    </main>
  );
}
