import { createApp } from './app.ts';
import { connectDatabase } from './database.ts';
import { createLinkStore } from './link-store.ts';

const port = Number(process.env.PORT ?? 3000);
const baseUrl = process.env.BASE_URL ?? `http://localhost:${port}`;

if (!/^https?:\/\//.test(baseUrl) || !URL.canParse(baseUrl)) {
  throw new Error(`BASE_URL must be an absolute http or https URL, got "${baseUrl}"`);
}

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error('DATABASE_URL is required. Copy .env.example to .env to get started.');
}

const pool = await connectDatabase(databaseUrl);
const app = createApp({ store: createLinkStore(pool), baseUrl });

app.listen(port, (error) => {
  if (error) {
    throw error;
  }
  console.log(`Server listening on port ${port}`);
});
