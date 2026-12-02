const SITE = "http://same-site.invalid";

/**
 * A same-site path to return to after sign-in, or "/". Blocks open redirects: the
 * value is read the way a browser reads it (the URL parser drops tabs and newlines
 * and treats "\" as "/", so "/\t/evil.example" is "//evil.example") and kept only
 * if it stays on this site.
 */
export function safeNext(value: unknown): string {
  if (typeof value !== "string" || !value.startsWith("/")) return "/";
  let url: URL;
  try {
    url = new URL(value, SITE);
  } catch {
    return "/";
  }
  if (url.origin !== SITE) return "/";
  return url.pathname + url.search + url.hash;
}
