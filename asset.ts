/**
 * Resolve a public asset against Vite's configured base path.
 * This keeps images working whether the site is hosted at a domain root
 * (e.g. tytcafe.com) or under a GitHub Pages project subpath
 * (e.g. username.github.io/tyt-cafe).
 */
const baseUrl = (import.meta as ImportMeta & { env?: { BASE_URL?: string } }).env?.BASE_URL ?? "/";

export function asset(path: string): string {
  const embedded = (
    globalThis as typeof globalThis & { __TYT_EMBEDDED_ASSETS__?: Record<string, string> }
  ).__TYT_EMBEDDED_ASSETS__?.[path];
  if (embedded) return embedded;

  const cleanPath = path.replace(/^\/+/, "");
  const base = baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`;
  return `${base}${cleanPath}`;
}
