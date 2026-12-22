export const THEME_MODES = Object.freeze(['dark', 'light', 'system']);
export const STORAGE_KEY = 'ack-theme-preference';
export const MEDIA_QUERY_DARK = '(prefers-color-scheme: dark)';

/**
 * Normalizes a persisted or user-supplied theme preference to one of
 * 'dark', 'light', or 'system'. Invalid or missing values fall back to 'system'.
 *
 * @param {unknown} value
 * @returns {'dark' | 'light' | 'system'}
 */
export function normalizeThemePreference(value) {
  if (value === 'dark' || value === 'light' || value === 'system') {
    return value;
  }
  return 'system';
}

/**
 * Resolves the effective visual theme ('dark' | 'light') from the stored
 * preference and the current OS color-scheme preference.
 *
 * @param {'dark' | 'light' | 'system'} preference
 * @param {boolean} systemPrefersDark
 * @returns {'dark' | 'light'}
 */
export function resolveTheme(preference, systemPrefersDark) {
  const normalized = normalizeThemePreference(preference);
  if (normalized === 'system') {
    return systemPrefersDark ? 'dark' : 'light';
  }
  return normalized;
}

/**
 * Safely reads the saved theme preference from storage.
 * Never throws when storage is unavailable or blocked (e.g. private browsing).
 *
 * @param {Storage | null | undefined} storage
 * @returns {{ preference: 'dark' | 'light' | 'system', storageAvailable: boolean }}
 */
export function readStoredTheme(storage) {
  if (!storage || typeof storage.getItem !== 'function') {
    return { preference: 'system', storageAvailable: false };
  }
  try {
    const raw = storage.getItem(STORAGE_KEY);
    return {
      preference: normalizeThemePreference(raw),
      storageAvailable: true,
    };
  } catch {
    return { preference: 'system', storageAvailable: false };
  }
}

/**
 * Safely writes the user's explicit preference to storage, kept strictly
 * separate from the resolved dark/light value.
 *
 * @param {Storage | null | undefined} storage
 * @param {'dark' | 'light' | 'system'} preference
 * @returns {boolean} True when persisted successfully.
 */
export function writeStoredTheme(storage, preference) {
  if (!storage || typeof storage.setItem !== 'function') {
    return false;
  }
  const normalized = normalizeThemePreference(preference);
  try {
    storage.setItem(STORAGE_KEY, normalized);
    return true;
  } catch {
    return false;
  }
}

/**
 * Checks the OS color-scheme preference safely. Defaults to dark when
 * matchMedia is unavailable so the approved dark identity renders gracefully.
 *
 * @param {Window | null | undefined} win
 * @returns {boolean}
 */
export function getSystemPrefersDark(win) {
  if (!win || typeof win.matchMedia !== 'function') {
    return true;
  }
  try {
    return Boolean(win.matchMedia(MEDIA_QUERY_DARK).matches);
  } catch {
    return true;
  }
}

/**
 * Applies the resolved theme and selected preference to the document root
 * element along with native color-scheme synchronization.
 *
 * @param {HTMLElement | null | undefined} root
 * @param {'dark' | 'light'} resolvedTheme
 * @param {'dark' | 'light' | 'system'} preference
 */
export function applyResolvedTheme(root, resolvedTheme, preference) {
  if (!root) return;
  const safeResolved = resolvedTheme === 'light' ? 'light' : 'dark';
  const safePreference = normalizeThemePreference(preference);
  if (typeof root.setAttribute === 'function') {
    root.setAttribute('data-theme', safeResolved);
    root.setAttribute('data-theme-preference', safePreference);
  }
  if (root.style) {
    root.style.colorScheme = safeResolved;
  }
}
