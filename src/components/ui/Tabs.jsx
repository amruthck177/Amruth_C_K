import React, { useId, useRef } from 'react';

/**
 * Accessible Tabs / Filter primitive.
 * Supports ArrowLeft/ArrowRight/Home/End keyboard navigation.
 */
export function Tabs({
  items,
  value,
  onChange,
  label,
  mode = 'tabs',
  className = '',
  children,
}) {
  const baseId = useId();
  const triggerRefs = useRef([]);

  const handleKeyDown = (event, index) => {
    const enabledIndices = items
      .map((item, i) => (item.disabled ? -1 : i))
      .filter((i) => i !== -1);
    if (enabledIndices.length === 0) return;

    const currentPos = enabledIndices.indexOf(index);
    let targetIndex = -1;

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      targetIndex = enabledIndices[(currentPos + 1) % enabledIndices.length];
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      targetIndex =
        enabledIndices[(currentPos - 1 + enabledIndices.length) % enabledIndices.length];
    } else if (event.key === 'Home') {
      targetIndex = enabledIndices[0];
    } else if (event.key === 'End') {
      targetIndex = enabledIndices[enabledIndices.length - 1];
    }

    if (targetIndex !== -1) {
      event.preventDefault();
      onChange(items[targetIndex].id);
      triggerRefs.current[targetIndex]?.focus();
    }
  };

  const isFilterMode = mode === 'filter';
  const activeTabId = `${baseId}-tab-${value}`;
  const panelId = `${baseId}-panel`;

  return (
    <div className={['ui-tabs', className].filter(Boolean).join(' ')}>
      <div
        className="ui-tabs__list"
        role={isFilterMode ? 'group' : 'tablist'}
        aria-label={label}
      >
        {items.map((item, index) => {
          const isSelected = item.id === value;
          const tabId = `${baseId}-tab-${item.id}`;
          return (
            <button
              key={item.id}
              ref={(el) => {
                triggerRefs.current[index] = el;
              }}
              id={isFilterMode ? undefined : tabId}
              type="button"
              role={isFilterMode ? undefined : 'tab'}
              aria-selected={isFilterMode ? undefined : isSelected}
              aria-pressed={isFilterMode ? isSelected : undefined}
              aria-controls={isFilterMode ? undefined : panelId}
              tabIndex={isFilterMode ? 0 : isSelected ? 0 : -1}
              disabled={Boolean(item.disabled)}
              className="ui-tabs__trigger"
              onClick={() => onChange(item.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      {children !== undefined && (
        <div
          id={isFilterMode ? undefined : panelId}
          role={isFilterMode ? undefined : 'tabpanel'}
          aria-labelledby={isFilterMode ? undefined : activeTabId}
          className="ui-tabs__panel"
        >
          {children}
        </div>
      )}
    </div>
  );
}
