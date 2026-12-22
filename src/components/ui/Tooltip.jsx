import React, { useId, useState } from 'react';

/**
 * Supplementary tooltip available on both hover and keyboard focus,
 * dismissible with Escape. Never use for essential-only information.
 */
export function Tooltip({ content, children, className = '' }) {
  const tooltipId = useId();
  const [open, setOpen] = useState(false);

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      setOpen(false);
    }
  };

  return (
    <span
      className={['ui-tooltip', className].filter(Boolean).join(' ')}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      onKeyDown={handleKeyDown}
    >
      {React.isValidElement(children)
        ? React.cloneElement(children, {
            'aria-describedby': open ? tooltipId : undefined,
          })
        : children}
      {open && (
        <span id={tooltipId} role="tooltip" className="ui-tooltip__content">
          {content}
        </span>
      )}
    </span>
  );
}
