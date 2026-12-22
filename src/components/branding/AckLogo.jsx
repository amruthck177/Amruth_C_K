import React, { useId } from 'react';
import { useTheme } from '../theme/ThemeProvider.jsx';

/**
 * Luxury metallic ACK serif wordmark (C04).
 * Uses uppercase serif typography, a theme-aware metallic gradient,
 * subtle specular reflection, and a thin metallic underline.
 *
 * @param {{
 *   variant?: 'auto' | 'dark' | 'light',
 *   size?: 'sm' | 'md' | 'lg',
 *   className?: string,
 *   decorative?: boolean
 * }} props
 */
export function AckLogo({
  variant = 'auto',
  size = 'md',
  className = '',
  decorative = false,
}) {
  const { resolvedTheme } = useTheme();
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const metalId = `ack-metal-${uid}`;
  const sheenId = `ack-sheen-${uid}`;
  const lineId = `ack-line-${uid}`;

  const activeVariant = variant === 'auto' ? resolvedTheme : variant;
  const isLight = activeVariant === 'light';

  // Dark: brushed silver metallic reflection; Light: refined platinum-slate for strong contrast
  const stops = isLight
    ? [
        { offset: '0%', color: '#0F172A' },
        { offset: '30%', color: '#334155' },
        { offset: '52%', color: '#0F172A' },
        { offset: '78%', color: '#475569' },
        { offset: '100%', color: '#0F172A' },
      ]
    : [
        { offset: '0%', color: '#CBD5E1' },
        { offset: '28%', color: '#FFFFFF' },
        { offset: '50%', color: '#94A3B8' },
        { offset: '74%', color: '#F1F5F9' },
        { offset: '100%', color: '#CBD5E1' },
      ];

  const lineAccent = isLight ? '#1D4ED8' : '#38BDF8';
  const lineEdge = isLight ? '#64748B' : '#CBD5E1';

  const classes = ['ack-logo', `ack-logo--${size}`, `ack-logo--${activeVariant}`, className]
    .filter(Boolean)
    .join(' ');

  return (
    <span className={classes}>
      <svg
        viewBox="0 0 118 42"
        className="ack-logo__svg"
        role={decorative ? undefined : 'img'}
        aria-label={decorative ? undefined : 'ACK — Amruth C K'}
        aria-hidden={decorative ? 'true' : undefined}
        focusable="false"
      >
        <defs>
          <linearGradient id={metalId} x1="0%" y1="0%" x2="100%" y2="100%">
            {stops.map((stop) => (
              <stop key={stop.offset} offset={stop.offset} stopColor={stop.color} />
            ))}
          </linearGradient>
          <linearGradient id={sheenId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity={isLight ? '0.28' : '0.45'} />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={lineId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={lineEdge} stopOpacity="0.15" />
            <stop offset="30%" stopColor={lineEdge} stopOpacity="0.85" />
            <stop offset="50%" stopColor={lineAccent} stopOpacity="1" />
            <stop offset="70%" stopColor={lineEdge} stopOpacity="0.85" />
            <stop offset="100%" stopColor={lineEdge} stopOpacity="0.15" />
          </linearGradient>
        </defs>

        <text
          x="59"
          y="29"
          textAnchor="middle"
          fill={`url(#${metalId})`}
          className="ack-logo__wordmark"
        >
          ACK
        </text>
        <rect
          x="10"
          y="35"
          width="98"
          height="1.5"
          rx="0.75"
          fill={`url(#${lineId})`}
          className="ack-logo__underline"
        />
        <rect
          x="-32"
          y="2"
          width="32"
          height="32"
          fill={`url(#${sheenId})`}
          className="ack-logo__sheen"
          aria-hidden="true"
        />
      </svg>
    </span>
  );
}
