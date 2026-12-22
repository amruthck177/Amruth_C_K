const ALLOWED_PROTOCOLS = new Set(['https:', 'http:', 'mailto:']);

/**
 * Validates that a URL uses an allow-listed scheme or is a safe relative/hash
 * path. Blocks executable schemes (javascript:, data:, vbscript:),
 * protocol-relative URLs (//, /\\, \\\\), embedded control characters,
 * malformed schemes (http:example.com), and credentialed URLs (user:pass@host).
 *
 * @param {unknown} href
 * @returns {boolean}
 */
export function isSafeUrl(href) {
  if (typeof href !== 'string') return false;
  const trimmed = href.trim();
  if (!trimmed) return false;

  // Reject ASCII control characters anywhere in the URL (prevents obfuscated schemes and header injection)
  if (/[\u0000-\u001f\u007f]/.test(trimmed)) {
    return false;
  }

  // Same-page hash anchors
  if (trimmed.startsWith('#')) {
    return true;
  }

  // Reject backslash-prefixed paths (browsers may normalize /\evil.com or \\evil.com to protocol-relative)
  if (trimmed.startsWith('\\') || trimmed.startsWith('/\\')) {
    return false;
  }

  // Safe root-relative paths; reject protocol-relative '//'
  if (trimmed.startsWith('/')) {
    return !trimmed.startsWith('//');
  }

  let parsed;
  try {
    parsed = new URL(trimmed);
  } catch {
    return false;
  }

  if (!ALLOWED_PROTOCOLS.has(parsed.protocol)) {
    return false;
  }

  if (parsed.protocol === 'mailto:') {
    try {
      const address = decodeURIComponent(parsed.pathname).trim();
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address);
    } catch {
      return false;
    }
  }

  // Reject backslashes anywhere and require explicit scheme://authority without excess slashes
  if (/\\/.test(trimmed) || !/^https?:\/\/[^/\\\s]+/i.test(trimmed)) {
    return false;
  }
  if (!parsed.hostname || parsed.username || parsed.password) {
    return false;
  }

  return true;
}

/**
 * Returns true for validated absolute http(s) URLs.
 *
 * @param {unknown} href
 * @returns {boolean}
 */
export function isExternalUrl(href) {
  if (!isSafeUrl(href)) return false;
  return /^https?:\/\//i.test(href.trim());
}

/**
 * Produces safe HTML anchor attributes for a given href and target preference.
 * Returns null if the URL fails validation so callers never render unsafe links.
 *
 * @param {unknown} href
 * @param {{ openInNewTab?: boolean }} [options]
 * @returns {{ href: string, target?: string, rel?: string } | null}
 */
export function getSafeLinkProps(href, options = {}) {
  if (!isSafeUrl(href)) return null;
  const trimmed = href.trim();
  const external = isExternalUrl(trimmed);
  const shouldOpenNewTab = options.openInNewTab ?? external;

  if (shouldOpenNewTab) {
    return {
      href: trimmed,
      target: '_blank',
      rel: 'noopener noreferrer',
    };
  }

  return { href: trimmed };
}
