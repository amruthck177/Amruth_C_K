import React, { useRef } from 'react';
import { THEME_MODES } from '../../utils/theme.js';
import { useTheme } from './ThemeProvider.jsx';

const MODE_META = {
  dark: { label: 'Dark', ariaLabel: 'Use dark theme' },
  light: { label: 'Light', ariaLabel: 'Use light theme' },
  system: { label: 'System', ariaLabel: 'Use system theme preference' },
};

function ModeIcon({ mode }) {
  if (mode === 'dark') {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
    );
  }
  if (mode === 'light') {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
      </svg>
    );
  }
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
      <path d="M8 21h8M12 17v4" />
    </svg>
  );
}

export function ThemeSwitcher({ className = '' }) {
  const { preference, resolvedTheme, setPreference } = useTheme();
  const buttonRefs = useRef([]);

  const handleKeyDown = (event, index) => {
    let nextIndex = -1;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (index + 1) % THEME_MODES.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (index - 1 + THEME_MODES.length) % THEME_MODES.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = THEME_MODES.length - 1;
    }

    if (nextIndex !== -1) {
      event.preventDefault();
      const nextMode = THEME_MODES[nextIndex];
      setPreference(nextMode);
      buttonRefs.current[nextIndex]?.focus();
    }
  };

  const groupClass = ['theme-switcher', className].filter(Boolean).join(' ');

  return (
    <div
      className={groupClass}
      role="radiogroup"
      aria-label={`Color theme (currently ${resolvedTheme})`}
    >
      {THEME_MODES.map((mode, index) => {
        const isSelected = preference === mode;
        const meta = MODE_META[mode];
        return (
          <button
            key={mode}
            ref={(el) => {
              buttonRefs.current[index] = el;
            }}
            type="button"
            role="radio"
            aria-checked={isSelected}
            aria-label={meta.ariaLabel}
            tabIndex={isSelected ? 0 : -1}
            className="theme-switcher__option"
            onClick={() => setPreference(mode)}
            onKeyDown={(event) => handleKeyDown(event, index)}
          >
            <ModeIcon mode={mode} />
            <span>{meta.label}</span>
          </button>
        );
      })}
    </div>
  );
}
