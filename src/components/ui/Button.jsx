import React from 'react';
import { getSafeLinkProps } from '../../utils/url.js';

export function Button({
  variant = 'primary',
  size = 'md',
  href,
  openInNewTab,
  type = 'button',
  disabled = false,
  loading = false,
  className = '',
  children,
  onClick,
  ...props
}) {
  const classes = [
    'ui-button',
    `ui-button--${variant}`,
    size === 'sm' ? 'ui-button--sm' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const isUnavailable = disabled || loading;

  if (href !== undefined) {
    const safeProps = getSafeLinkProps(href, { openInNewTab });
    if (!safeProps) {
      return null;
    }

    if (isUnavailable) {
      return (
        <span className={classes} aria-disabled="true" {...props}>
          {children}
        </span>
      );
    }

    return (
      <a className={classes} {...safeProps} onClick={onClick} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      disabled={isUnavailable}
      aria-busy={loading || undefined}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
}
