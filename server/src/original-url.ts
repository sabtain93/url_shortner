const MAX_URL_LENGTH = 2048;

/** Returns why the value can't be an original URL, or undefined if it is valid. */
export function findUrlProblem(value: string, baseUrl: string): string | undefined {
  if (value.length > MAX_URL_LENGTH) {
    return `url must be at most ${MAX_URL_LENGTH} characters`;
  }

  // Postgres can't store this character in text.
  if (value.includes('\0')) {
    return 'url must not contain null characters';
  }

  const url = URL.parse(value);
  if (!url || (url.protocol !== 'http:' && url.protocol !== 'https:')) {
    return 'url must be an absolute http or https URL';
  }

  // Compare hosts, not origins, so http and https versions of our own address are both caught.
  if (url.host === new URL(baseUrl).host) {
    return 'url must not point to this URL shortener';
  }

  return undefined;
}
