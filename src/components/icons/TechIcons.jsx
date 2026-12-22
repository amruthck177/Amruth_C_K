import React from 'react';

/**
 * Minimal repository-original vector emblems for verified technologies.
 * Decorative (aria-hidden="true") — accessible labels are provided by parent controls.
 */
export function TechIcon({ id }) {
  const common = {
    width: 18,
    height: 18,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };

  switch (id) {
    case 'html':
      return (
        <svg {...common}>
          <path d="M4 3h16l-1.5 15L12 21l-6.5-3L4 3Z" />
          <path d="M8 8h8l-.5 4H9l.3 3 2.7 1 2.7-1 .2-1.5" />
        </svg>
      );
    case 'css':
      return (
        <svg {...common}>
          <path d="M4 3h16l-1.5 15L12 21l-6.5-3L4 3Z" />
          <path d="M8.5 8h7l-.3 3.5H9.5l2.5 1 2.5-1L14 15l-2 1-2-1" />
        </svg>
      );
    case 'javascript':
      return (
        <svg {...common}>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M10 10v5a2 2 0 0 1-2 2H7" />
          <path d="M14 11.5c0-.8.7-1.5 1.7-1.5s1.8.6 1.8 1.4c0 1.8-3.5 1.3-3.5 3.3 0 .9.8 1.6 1.8 1.6s1.7-.6 1.7-1.4" />
        </svg>
      );
    case 'react':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'python':
      return (
        <svg {...common}>
          <path d="M12 3c-3 0-4 1.2-4 3.2V9h5v1H7.2C5 10 4 11.5 4 14s1 4 3.2 4H9v-2.5c0-1.6 1.2-2.5 3-2.5h4c1.6 0 2.5-1 2.5-2.5V6.2C18.5 4.2 16 3 12 3Z" />
          <circle cx="10.2" cy="6" r="0.8" fill="currentColor" stroke="none" />
          <path d="M15 15v2.8c0 2-1.5 3.2-4 3.2-2.5 0-4-1.2-4-3.2V16" />
        </svg>
      );
    case 'flask':
      return (
        <svg {...common}>
          <path d="M9 3h6" />
          <path d="M10 3v5.5L5.2 17.4A2 2 0 0 0 7 20h10a2 2 0 0 0 1.8-2.6L14 8.5V3" />
          <path d="M7.5 15h9" />
        </svg>
      );
    case 'typescript':
      return (
        <svg {...common}>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M7 9h6M10 9v7" />
          <path d="M14.5 11.5c0-.8.7-1.4 1.6-1.4s1.6.5 1.6 1.2c0 1.6-3.2 1.1-3.2 3 0 .8.7 1.4 1.6 1.4s1.6-.6 1.6-1.3" />
        </svg>
      );
    case 'fastapi':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="m13 7-4 6h4l-1 4 4-6h-4l1-4Z" />
        </svg>
      );
    case 'nodejs-express':
      return (
        <svg {...common}>
          <path d="M12 3 4 7.5v9L12 21l8-4.5v-9L12 3Z" />
          <path d="M9 12h6M9 9.5h4.5M9 14.5h4.5" />
        </svg>
      );
    case 'ortools':
      return (
        <svg {...common}>
          <rect x="4" y="4" width="6" height="6" rx="1" />
          <rect x="14" y="4" width="6" height="6" rx="1" />
          <rect x="4" y="14" width="6" height="6" rx="1" />
          <circle cx="17" cy="17" r="3" />
        </svg>
      );
    case 'mysql':
    case 'mongodb':
    case 'sqlite':
      return (
        <svg {...common}>
          <ellipse cx="12" cy="6" rx="7" ry="3" />
          <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6" />
          <path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
        </svg>
      );
    case 'ai-ml-foundations':
      return (
        <svg {...common}>
          <circle cx="6" cy="7" r="2" />
          <circle cx="6" cy="17" r="2" />
          <circle cx="18" cy="12" r="2" />
          <circle cx="12" cy="12" r="2" />
          <path d="M7.8 8 10.4 10.8M7.8 16l2.6-2.8M14 12h2" />
        </svg>
      );
    case 'computer-vision-exploration':
      return (
        <svg {...common}>
          <path d="M2 12s3.8-6 10-6 10 6 10 6-3.8 6-10 6-10-6-10-6Z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
    case 'git':
      return (
        <svg {...common}>
          <circle cx="7" cy="6" r="2" />
          <circle cx="7" cy="18" r="2" />
          <circle cx="17" cy="12" r="2" />
          <path d="M7 8v8M9 7l6 4" />
        </svg>
      );
    case 'github':
    default:
      return (
        <svg {...common}>
          <path d="M9 19c-4 1.2-4-2-6-2.5M15 21v-3.2a2.8 2.8 0 0 0-.8-2.2c2.7-.3 5.5-1.3 5.5-6a4.7 4.7 0 0 0-1.3-3.2 4.3 4.3 0 0 0-.1-3.2s-1-.3-3.3 1.2a11.4 11.4 0 0 0-6 0C6.7 2.9 5.7 3.2 5.7 3.2a4.3 4.3 0 0 0-.1 3.2A4.7 4.7 0 0 0 4.3 9.6c0 4.7 2.8 5.7 5.5 6a2.8 2.8 0 0 0-.8 2.2V21" />
        </svg>
      );
  }
}
