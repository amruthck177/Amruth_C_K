export const OPENING_SESSION_KEY = 'ack-opening-seen';
export const OPENING_DURATION_MS = 2200;

/**
 * Checks whether the opening animation should run on initial mount.
 * Returns false immediately if reduced motion is preferred, if the user
 * already saw the intro in this session, or if the environment lacks DOM APIs.
 * If sessionStorage is blocked/throws, we still allow the non-blocking
 * skippable intro once per page load without throwing.
 *
 * @param {{
 *   storage?: Storage | null,
 *   prefersReducedMotion?: boolean,
 * }} [options]
 * @returns {boolean}
 */
export function shouldShowOpening(options = {}) {
  const { storage, prefersReducedMotion = false } = options;
  if (prefersReducedMotion) {
    return false;
  }
  if (!storage || typeof storage.getItem !== 'function') {
    return true;
  }
  try {
    return storage.getItem(OPENING_SESSION_KEY) !== '1';
  } catch {
    return true;
  }
}

/**
 * Safely marks the opening sequence as seen for the current browsing session.
 * Never throws when sessionStorage is unavailable or restricted.
 *
 * @param {Storage | null | undefined} storage
 * @returns {boolean}
 */
export function markOpeningSeen(storage) {
  if (!storage || typeof storage.setItem !== 'function') {
    return false;
  }
  try {
    storage.setItem(OPENING_SESSION_KEY, '1');
    return true;
  } catch {
    return false;
  }
}
