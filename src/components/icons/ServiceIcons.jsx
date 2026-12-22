import React from 'react';

/**
 * Repository-original inline SVG icons for Stage 6 freelancing services.
 * Decorative (aria-hidden="true") — service titles provide accessible names.
 */
export function ServiceIcon({ id }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };

  switch (id) {
    case 'website-development':
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M3 9h18M9 14l-2 2 2 2M15 14l2 2-2 2" />
        </svg>
      );
    case 'landing-page-development':
      return (
        <svg {...common}>
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M3 8h18M7 13h6M7 17h4" />
          <rect x="15" y="12" width="3" height="5" rx="0.5" />
        </svg>
      );
    case 'portfolio-website-development':
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <circle cx="8.5" cy="11" r="2" />
          <path d="M6 16c.6-1.4 1.8-2 2.5-2s1.9.6 2.5 2M14 10h4M14 14h4" />
        </svg>
      );
    case 'responsive-web-design':
      return (
        <svg {...common}>
          <rect x="2" y="4" width="14" height="12" rx="2" />
          <path d="M6 20h6M9 16v4" />
          <rect x="16" y="8" width="6" height="12" rx="1.5" />
        </svg>
      );
    case 'website-ui-redesign':
      return (
        <svg {...common}>
          <path d="M12 3l1.9 4.5L18.5 9l-4.6 1.5L12 15l-1.9-4.5L5.5 9l4.6-1.5L12 3Z" />
          <path d="M5 19h14" />
        </svg>
      );
    case 'frontend-bug-fixing':
    default:
      return (
        <svg {...common}>
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z" />
        </svg>
      );
  }
}
