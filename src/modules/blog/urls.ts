const SAFE_PROTOCOLS = new Set(["http:", "https:", "mailto:"]);

export function isSafeUrl(value: string | undefined): value is string {
  if (!value) {
    return false;
  }

  const url = value.trim();
  if (!url) {
    return false;
  }

  if (url.startsWith("/") || url.startsWith("#") || url.startsWith("?")) {
    return !url.startsWith("//");
  }

  try {
    const parsed = new URL(url);
    return SAFE_PROTOCOLS.has(parsed.protocol);
  } catch {
    return false;
  }
}

export function sanitizeUrl(value: string | undefined): string {
  return isSafeUrl(value) ? value.trim() : "";
}
