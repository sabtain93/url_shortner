import express, { type ErrorRequestHandler, type Express } from 'express';
import { generateCode } from './code.ts';
import type { LinkStore } from './link-store.ts';
import { findUrlProblem } from './original-url.ts';

interface AppOptions {
  store: LinkStore;
  baseUrl: string;
}

export function createApp({ store, baseUrl }: AppOptions): Express {
  const app = express();
  const shortUrlPrefix = baseUrl.replace(/\/+$/, '');

  app.use(express.json());

  app.get('/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.post('/links', async (req, res) => {
    const body = req.body as { url?: unknown } | undefined;
    const originalUrl = body?.url;
    if (typeof originalUrl !== 'string') {
      res.status(400).json({ error: 'url is required and must be a string' });
      return;
    }

    const problem = findUrlProblem(originalUrl, baseUrl);
    if (problem) {
      res.status(400).json({ error: problem });
      return;
    }

    let code = generateCode();
    while (!(await store.create(code, originalUrl))) {
      code = generateCode();
    }

    res.status(201).json({ code, shortUrl: `${shortUrlPrefix}/${code}`, originalUrl });
  });

  app.get('/stats/:code', async (req, res) => {
    const link = await store.find(req.params.code);
    if (!link) {
      res.status(404).json({ error: 'Link not found' });
      return;
    }
    res.json({ code: link.code, clicks: link.clicks });
  });

  app.get('/:code', async (req, res) => {
    const { code } = req.params;
    // Express also sends HEAD requests here. They get the redirect but are not clicks.
    const link = req.method === 'HEAD' ? await store.find(code) : await store.recordClick(code);
    if (!link) {
      res.status(404).json({ error: 'Link not found' });
      return;
    }

    // A cached redirect would be a missed click.
    res.set('Cache-Control', 'no-store');
    // The parsed form is always safe to send as a header, whatever characters were submitted.
    res.set('Location', new URL(link.originalUrl).href);
    res.status(302).end();
  });

  app.use((_req, res) => {
    res.status(404).json({ error: 'Not found' });
  });

  app.use(handleError);

  return app;
}

const handleError: ErrorRequestHandler = (error: unknown, _req, res, next) => {
  if (res.headersSent) {
    next(error);
    return;
  }

  // Express marks errors caused by the request, such as malformed JSON, with a 4xx status.
  const status = error instanceof Error && 'status' in error ? error.status : undefined;
  if (typeof status === 'number' && status >= 400 && status < 500) {
    res.status(status).json({ error: status === 413 ? 'Request body is too large' : 'Malformed request' });
    return;
  }

  console.error(error);
  res.status(500).json({ error: 'Internal server error' });
};
