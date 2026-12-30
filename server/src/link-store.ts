import type { Pool } from 'pg';

export interface Link {
  code: string;
  originalUrl: string;
  owner: string;
  clicks: number;
}

export interface LinkStore {
  /** Saves a new link with no clicks. Resolves to false if the code is already taken. */
  create(link: Omit<Link, 'clicks'>): Promise<boolean>;
  find(code: string): Promise<Link | undefined>;
  /** Saves one click and resolves to the updated link, or undefined if the code is unknown. */
  recordClick(code: string): Promise<Link | undefined>;
}

export function createLinkStore(pool: Pool): LinkStore {
  return {
    async create({ code, originalUrl, owner }) {
      const result = await pool.query(
        'INSERT INTO links (code, url, owner) VALUES ($1, $2, $3) ON CONFLICT (code) DO NOTHING',
        [code, originalUrl, owner],
      );
      return result.rowCount === 1;
    },

    async find(code) {
      const result = await pool.query<Link>(
        `SELECT code, url AS "originalUrl", owner, click_count AS clicks
         FROM links
         WHERE code = $1`,
        [code],
      );
      return result.rows[0];
    },

    async recordClick(code) {
      // A single statement, so the count and the event are always saved together or not at all.
      const result = await pool.query<Link>(
        `WITH clicked AS (
           UPDATE links SET click_count = click_count + 1
           WHERE code = $1
           RETURNING id, code, url, owner, click_count
         ), event AS (
           INSERT INTO click_events (link_id) SELECT id FROM clicked
         )
         SELECT code, url AS "originalUrl", owner, click_count AS clicks FROM clicked`,
        [code],
      );
      return result.rows[0];
    },
  };
}
