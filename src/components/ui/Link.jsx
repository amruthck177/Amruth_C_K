import React from 'react';
import { getSafeLinkProps } from '../../utils/url.js';

export function Link({
  href,
  openInNewTab,
  className = '',
  children,
  ...props
}) {
  const safeProps = getSafeLinkProps(href, { openInNewTab });
  if (!safeProps) {
    return null;
  }

  const classes = ['ui-link', className].filter(Boolean).join(' ');
  const isNewTab = safeProps.target === '_blank';

  return (
    <a className={classes} {...safeProps} {...props}>
      {children}
      {isNewTab && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}
