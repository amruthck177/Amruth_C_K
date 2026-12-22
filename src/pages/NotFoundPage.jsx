import React from 'react';
import { Link as RouterLink } from 'react-router';
import { EmptyState, Section } from '../components/ui/index.js';

export function NotFoundPage({
  title = 'Page not found',
  description = 'The page you requested does not exist or has moved.',
}) {
  return (
    <Section id="not-found" divided={false}>
      <EmptyState
        title={title}
        description={description}
        action={
          <div className="actions-row" style={{ justifyContent: 'center', marginTop: 'var(--space-4)' }}>
            <RouterLink to="/" className="ui-button ui-button--primary">
              Return home
            </RouterLink>
            <RouterLink to="/projects" className="ui-button ui-button--secondary">
              Browse projects
            </RouterLink>
          </div>
        }
      />
    </Section>
  );
}
