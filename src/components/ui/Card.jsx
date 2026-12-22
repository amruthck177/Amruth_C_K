import React from 'react';

export function Card({
  as: Component = 'article',
  variant = 'surface',
  interactive = false,
  className = '',
  children,
  ...props
}) {
  const classes = [
    'ui-card',
    variant === 'elevated' ? 'ui-card--elevated' : '',
    interactive ? 'ui-card--interactive' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Component className={classes} {...props}>
      {children}
    </Component>
  );
}
