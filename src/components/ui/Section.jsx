import React from 'react';
import { Container } from './Container.jsx';

export function Section({
  id,
  className = '',
  containerClassName = '',
  divided = true,
  children,
  ...props
}) {
  const classes = ['ui-section', divided ? 'ui-section--divided' : '', className]
    .filter(Boolean)
    .join(' ');
  return (
    <section id={id} className={classes} {...props}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
