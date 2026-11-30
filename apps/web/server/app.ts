/**
 * The Express app React Router runs in, and the realtime server next to it.
 *
 * `server.ts` loads this module through Vite in development and from the
 * server build in production, so everything that should reload with the
 * app's code is imported from here, not from `server.ts`.
 */
import { createRequestHandler } from '@react-router/express';
import express from 'express';
import { createRealtimeServer } from '@/lib/realtime.server';
import { realtime as realtimeDefinition } from '@/realtime/handler.server';
import { isWwwSiteHostname, PUBLIC_SITE_ORIGIN, siteOrigin } from '@/lib/site-origin.server';
import { renderHomepageMarkdown } from '@/lib/site-markdown';

export const app = express();

app.disable('x-powered-by');
app.get('/__horizons/health', (_req, res) => {
	res.status(200).json({ status: 'ok' });
});
app.use((req, res, next) => {
	if ((req.method !== 'GET' && req.method !== 'HEAD') || !isWwwSiteHostname(req.hostname ?? '')) {
		return next();
	}

	const { pathname, search } = new URL(req.originalUrl, PUBLIC_SITE_ORIGIN);
	res.redirect(301, PUBLIC_SITE_ORIGIN + pathname + search);
});
app.get('/', (req, res, next) => {
	res.vary('Accept');
	if (req.accepts(['html', 'text/markdown']) !== 'text/markdown') return next();

	const origin = siteOrigin(new Request(`http://${req.get('host')}/`));
	res.type('text/markdown').send(renderHomepageMarkdown(origin));
});
app.use(
	createRequestHandler({
		build: () => import('virtual:react-router/server-build'),
		mode: process.env.NODE_ENV,
	}),
);

export const realtime = createRealtimeServer({ definition: realtimeDefinition });
