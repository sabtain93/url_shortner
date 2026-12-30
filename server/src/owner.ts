const MAX_OWNER_LENGTH = 100;

/** Returns why the trimmed value can't be an owner, or undefined if it is valid. */
export function findOwnerProblem(value: string): string | undefined {
  if (value.length === 0) {
    return 'owner must not be empty';
  }
  if (value.length > MAX_OWNER_LENGTH) {
    return `owner must be at most ${MAX_OWNER_LENGTH} characters`;
  }
  // Postgres can't store this character in text.
  if (value.includes('\0')) {
    return 'owner must not contain null characters';
  }
  return undefined;
}
