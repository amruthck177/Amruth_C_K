import React from 'react';

export function EmptyState({ title, description, action, className = '' }) {
  const classes = ['ui-empty-state', className].filter(Boolean).join(' ');
  return (
    <div className={classes} role="status">
      <h3 className="ui-empty-state__title">{title}</h3>
      {description && <p className="ui-empty-state__description">{description}</p>}
      {action && <div>{action}</div>}
    </div>
  );
}
