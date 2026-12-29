export interface Link {
  code: string;
  originalUrl: string;
  clicks: number;
}

/** Async so that a database can replace the in-memory version without changing callers. */
export interface LinkStore {
  /** Saves a new link with no clicks. Resolves to false if the code is already taken. */
  create(code: string, originalUrl: string): Promise<boolean>;
  find(code: string): Promise<Link | undefined>;
  /** Adds one click and resolves to the updated link, or undefined if the code is unknown. */
  recordClick(code: string): Promise<Link | undefined>;
}

export function createMemoryLinkStore(): LinkStore {
  const links = new Map<string, Link>();

  return {
    create(code, originalUrl) {
      if (links.has(code)) {
        return Promise.resolve(false);
      }
      links.set(code, { code, originalUrl, clicks: 0 });
      return Promise.resolve(true);
    },

    find(code) {
      const link = links.get(code);
      return Promise.resolve(link && { ...link });
    },

    recordClick(code) {
      const link = links.get(code);
      if (!link) {
        return Promise.resolve(undefined);
      }
      link.clicks += 1;
      return Promise.resolve({ ...link });
    },
  };
}
