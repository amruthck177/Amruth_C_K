import React from 'react';

export function IconButton({
  label,
  type = 'button',
  disabled = false,
  className = '',
  children,
  ...props
}) {
  const classes = ['ui-icon-button', className].filter(Boolean).join(' ');
  return (
    <button
      type={type}
      className={classes}
      aria-label={label}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}
