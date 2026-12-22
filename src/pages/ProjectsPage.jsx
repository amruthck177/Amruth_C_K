import React, { useState } from 'react';
import { Link as RouterLink } from 'react-router';
import { Badge, Card, Link, Section, Tabs } from '../components/ui/index.js';
import { PROJECTS } from '../data/projects.js';

const PROJECT_FILTERS = [
  { id: 'all', label: 'All projects' },
  { id: 'public', label: 'Public repositories' },
  { id: 'live', label: 'Live demo' },
  { id: 'private', label: 'Academic / private' },
];

export function ProjectsPage() {
  const [filter, setFilter] = useState('all');

  const filtered = PROJECTS.filter((project) => {
    if (filter === 'public') return Boolean(project.repositoryUrl);
    if (filter === 'live') return Boolean(project.liveDemoUrl);
    if (filter === 'private') return project.isPrivateRepo;
    return true;
  });

  return (
    <Section id="projects-index" divided={false}>
      <RouterLink to="/" className="ui-link case-study-back">
        ← Back to homepage
      </RouterLink>

      <p className="eyebrow">03 / PROJECTS INDEX</p>
      <h1 className="case-study-title">Featured Projects &amp; Case Studies</h1>
      <p className="case-study-lead" style={{ marginTop: 'var(--space-4)' }}>
        Six verified projects ordered by priority, with honest status labels, architecture notes,
        and repository links where publicly accessible.
      </p>

      <div style={{ marginTop: 'var(--space-8)' }}>
        <Tabs
          items={PROJECT_FILTERS}
          value={filter}
          onChange={setFilter}
          label="Filter projects"
          mode="filter"
        >
          <div className="projects-index-grid">
            {filtered.map((project) => (
              <Card key={project.id} interactive className="project-index-card">
                <div className="card-meta">
                  <span className="card-number">0{project.order}</span>
                  <Badge variant={project.badgeVariant}>{project.status}</Badge>
                </div>

                <h2 className="card-title" style={{ fontSize: 'var(--text-h3)' }}>
                  {project.title}
                </h2>
                <p>{project.shortDescription}</p>

                <ul className="project-stack-card__tech" aria-label="Technology stack">
                  {project.technologies.map((tech) => (
                    <li key={tech} className="project-tech-chip">
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="project-stack-card__actions">
                  <RouterLink
                    to={`/projects/${project.slug}`}
                    className="ui-button ui-button--primary ui-button--sm"
                  >
                    Read case study
                  </RouterLink>

                  {project.repositoryUrl && (
                    <Link href={project.repositoryUrl} className="project-stack-card__ext">
                      GitHub ↗
                    </Link>
                  )}

                  {project.liveDemoUrl && (
                    <Link href={project.liveDemoUrl} className="project-stack-card__ext">
                      Live demo ↗
                    </Link>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </Tabs>
      </div>
    </Section>
  );
}
