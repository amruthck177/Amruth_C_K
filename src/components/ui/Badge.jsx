import React from 'react';

export function Badge({
  variant = 'neutral',
  className = '',
  children,
  ...props
}) {
  const classes = [
    'ui-badge',
    variant !== 'neutral' ? `ui-badge--${variant}` : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <span className={classes} {...props}>
      {children}
    </span>
  );
}
