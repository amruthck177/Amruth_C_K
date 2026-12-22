import test from 'node:test';
import assert from 'node:assert/strict';
import {
  STORAGE_KEY,
  THEME_MODES,
  applyResolvedTheme,
  getSystemPrefersDark,
  normalizeThemePreference,
  readStoredTheme,
  resolveTheme,
  writeStoredTheme,
} from '../src/utils/theme.js';

test('THEME_MODES includes dark, light, and system', () => {
  assert.deepEqual([...THEME_MODES], ['dark', 'light', 'system']);
});

test('normalizeThemePreference accepts valid modes and defaults invalid values to system', () => {
  assert.equal(normalizeThemePreference('dark'), 'dark');
  assert.equal(normalizeThemePreference('light'), 'light');
  assert.equal(normalizeThemePreference('system'), 'system');
  assert.equal(normalizeThemePreference('blue'), 'system');
  assert.equal(normalizeThemePreference(null), 'system');
  assert.equal(normalizeThemePreference(undefined), 'system');
  assert.equal(normalizeThemePreference(123), 'system');
});

test('resolveTheme keeps explicit modes fixed and resolves system against OS preference', () => {
  assert.equal(resolveTheme('dark', false), 'dark');
  assert.equal(resolveTheme('dark', true), 'dark');
  assert.equal(resolveTheme('light', true), 'light');
  assert.equal(resolveTheme('light', false), 'light');
  assert.equal(resolveTheme('system', true), 'dark');
  assert.equal(resolveTheme('system', false), 'light');
  assert.equal(resolveTheme('invalid', false), 'light');
});

test('readStoredTheme reads valid preference and ignores invalid stored values', () => {
  const store = new Map([[STORAGE_KEY, 'light']]);
  const storage = { getItem: (k) => store.get(k) ?? null };
  assert.deepEqual(readStoredTheme(storage), { preference: 'light', storageAvailable: true });

  store.set(STORAGE_KEY, 'corrupted');
  assert.deepEqual(readStoredTheme(storage), { preference: 'system', storageAvailable: true });
});

test('readStoredTheme and writeStoredTheme handle unavailable or throwing storage gracefully', () => {
  assert.deepEqual(readStoredTheme(null), { preference: 'system', storageAvailable: false });
  assert.equal(writeStoredTheme(null, 'dark'), false);

  const throwingStorage = {
    getItem() {
      throw new Error('SecurityError: blocked');
    },
    setItem() {
      throw new Error('QuotaExceededError: blocked');
    },
  };
  assert.deepEqual(readStoredTheme(throwingStorage), {
    preference: 'system',
    storageAvailable: false,
  });
  assert.equal(writeStoredTheme(throwingStorage, 'dark'), false);
});

test('writeStoredTheme stores normalized preference separately from resolved value', () => {
  const store = new Map();
  const storage = { setItem: (k, v) => store.set(k, v) };
  assert.equal(writeStoredTheme(storage, 'system'), true);
  assert.equal(store.get(STORAGE_KEY), 'system');
  assert.equal(writeStoredTheme(storage, 'invalid'), true);
  assert.equal(store.get(STORAGE_KEY), 'system');
});

test('getSystemPrefersDark falls back to dark when matchMedia is missing or throws', () => {
  assert.equal(getSystemPrefersDark(null), true);
  assert.equal(getSystemPrefersDark({}), true);
  assert.equal(
    getSystemPrefersDark({
      matchMedia() {
        throw new Error('unavailable');
      },
    }),
    true
  );
  assert.equal(
    getSystemPrefersDark({ matchMedia: () => ({ matches: false }) }),
    false
  );
  assert.equal(
    getSystemPrefersDark({ matchMedia: () => ({ matches: true }) }),
    true
  );
});

test('applyResolvedTheme sets data-theme, data-theme-preference, and style.colorScheme', () => {
  const attrs = new Map();
  const root = {
    setAttribute: (k, v) => attrs.set(k, v),
    style: {},
  };
  applyResolvedTheme(root, 'light', 'system');
  assert.equal(attrs.get('data-theme'), 'light');
  assert.equal(attrs.get('data-theme-preference'), 'system');
  assert.equal(root.style.colorScheme, 'light');
});
