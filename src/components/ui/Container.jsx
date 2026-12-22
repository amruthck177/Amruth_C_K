import React from 'react';

export function Container({ as: Component = 'div', className = '', children, ...props }) {
  const classes = ['ui-container', className].filter(Boolean).join(' ');
  return (
    <Component className={classes} {...props}>
      {children}
    </Component>
  );
}
