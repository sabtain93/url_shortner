import { randomInt } from 'node:crypto';

const ALPHABET = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

// No route name (health, links, stats) is 7 characters long, so a code can never clash with one.
const CODE_LENGTH = 7;

export function generateCode(): string {
  return Array.from({ length: CODE_LENGTH }, () => ALPHABET.charAt(randomInt(ALPHABET.length))).join('');
}

export function isCode(value: string): boolean {
  return value.length === CODE_LENGTH && [...value].every((character) => ALPHABET.includes(character));
}
