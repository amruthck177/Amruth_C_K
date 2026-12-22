import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  MEDIA_QUERY_DARK,
  applyResolvedTheme,
  getSystemPrefersDark,
  normalizeThemePreference,
  readStoredTheme,
  resolveTheme,
  writeStoredTheme,
} from '../../utils/theme.js';

const ThemeContext = createContext(null);

function getSafeLocalStorage() {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function ThemeProvider({ children }) {
  const [state, setState] = useState(() => {
    const win = typeof window !== 'undefined' ? window : null;
    const { preference, storageAvailable } = readStoredTheme(getSafeLocalStorage());
    const systemPrefersDark = getSystemPrefersDark(win);
    return {
      preference,
      systemPrefersDark,
      storageAvailable,
    };
  });

  const resolvedTheme = resolveTheme(state.preference, state.systemPrefersDark);

  // Sync resolved theme to <html> immediately on mount and whenever it changes
  useEffect(() => {
    if (typeof document === 'undefined') return;
    applyResolvedTheme(document.documentElement, resolvedTheme, state.preference);
  }, [resolvedTheme, state.preference]);

  // Subscribe to OS color-scheme changes so 'system' mode reacts live
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined;
    }

    let mediaQuery;
    try {
      mediaQuery = window.matchMedia(MEDIA_QUERY_DARK);
    } catch {
      return undefined;
    }

    const handleChange = (event) => {
      setState((prev) => ({
        ...prev,
        systemPrefersDark: Boolean(event.matches),
      }));
    };

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }

    // Legacy Safari fallback
    if (typeof mediaQuery.addListener === 'function') {
      mediaQuery.addListener(handleChange);
      return () => mediaQuery.removeListener(handleChange);
    }

    return undefined;
  }, []);

  const setPreference = useCallback((nextValue) => {
    const nextPreference = normalizeThemePreference(nextValue);
    const persisted = writeStoredTheme(getSafeLocalStorage(), nextPreference);
    setState((prev) => ({
      ...prev,
      preference: nextPreference,
      storageAvailable: persisted ? true : prev.storageAvailable,
    }));
  }, []);

  const value = useMemo(
    () => ({
      preference: state.preference,
      resolvedTheme,
      setPreference,
      storageAvailable: state.storageAvailable,
    }),
    [state.preference, resolvedTheme, setPreference, state.storageAvailable]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider.');
  }
  return ctx;
}
