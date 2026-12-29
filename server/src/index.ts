import { createApp } from './app.ts';
import { createMemoryLinkStore } from './link-store.ts';

const port = Number(process.env.PORT ?? 3000);
const baseUrl = process.env.BASE_URL ?? `http://localhost:${port}`;

if (!/^https?:\/\//.test(baseUrl) || !URL.canParse(baseUrl)) {
  throw new Error(`BASE_URL must be an absolute http or https URL, got "${baseUrl}"`);
}

const app = createApp({ store: createMemoryLinkStore(), baseUrl });

app.listen(port, (error) => {
  if (error) {
    throw error;
  }
  console.log(`Server listening on port ${port}`);
});
