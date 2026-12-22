import React from 'react';
import { Link as RouterLink, useParams } from 'react-router';
import { Badge, Button, Card, Section } from '../components/ui/index.js';
import { PROJECTS, getProjectBySlug } from '../data/projects.js';
import { NotFoundPage } from './NotFoundPage.jsx';

export function ProjectDetailPage() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  if (!project) {
    return (
      <NotFoundPage
        title="Case study not found"
        description={`No project matches "${slug}". Explore the verified projects below.`}
      />
    );
  }

  const idx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = idx > 0 ? PROJECTS[idx - 1] : null;
  const nextProject = idx < PROJECTS.length - 1 ? PROJECTS[idx + 1] : null;

  return (
    <Section id="case-study" divided={false}>
      <RouterLink to="/projects" className="ui-link case-study-back">
        ← All projects
      </RouterLink>

      <header className="case-study-hero">
        <div className="case-study-meta">
          <span className="eyebrow" style={{ marginBottom: 0 }}>
            CASE STUDY 0{project.order}
          </span>
          <Badge variant={project.badgeVariant}>{project.status}</Badge>
        </div>

        <h1 className="case-study-title">{project.title}</h1>
        <p className="case-study-lead">{project.overview}</p>

        <ul className="project-stack-card__tech" aria-label="Technology stack">
          {project.technologies.map((tech) => (
            <li key={tech} className="project-tech-chip">
              {tech}
            </li>
          ))}
        </ul>

        <div className="case-study-links">
          {project.repositoryUrl && (
            <Button variant="primary" href={project.repositoryUrl}>
              View GitHub repository ↗
            </Button>
          )}
          {project.liveDemoUrl && (
            <Button variant="secondary" href={project.liveDemoUrl}>
              Open live demo ↗
            </Button>
          )}
          {project.isPrivateRepo && (
            <Badge variant="warning">Private repository · source omitted</Badge>
          )}
        </div>
      </header>

      <div className="case-study-grid">
        <Card as="section" className="case-study-block">
          <h2 className="case-study-block__title">Problem Statement</h2>
          <p>{project.problemStatement}</p>
        </Card>

        <Card as="section" className="case-study-block">
          <h2 className="case-study-block__title">Target Users</h2>
          <ul className="case-study-list">
            {project.targetUsers.map((user) => (
              <li key={user}>{user}</li>
            ))}
          </ul>
        </Card>

        <Card as="section" className="case-study-block case-study-block--full">
          <h2 className="case-study-block__title">Solution &amp; Architecture</h2>
          <p>{project.solution}</p>
          <p>{project.architecture}</p>
        </Card>

        <Card as="section" className="case-study-block">
          <h2 className="case-study-block__title">Implemented Features</h2>
          <ul className="case-study-list">
            {project.implementedFeatures.map((feat) => (
              <li key={feat}>{feat}</li>
            ))}
          </ul>
        </Card>

        {project.plannedFeatures.length > 0 && (
          <Card as="section" className="case-study-block">
            <h2 className="case-study-block__title">Planned / Scope Boundaries</h2>
            <ul className="case-study-list">
              {project.plannedFeatures.map((feat) => (
                <li key={feat}>{feat}</li>
              ))}
            </ul>
          </Card>
        )}

        {project.contributions && (
          <Card as="section" className="case-study-block">
            <h2 className="case-study-block__title">Team &amp; Attribution</h2>
            <p>{project.contributions}</p>
          </Card>
        )}

        <Card as="section" className="case-study-block">
          <h2 className="case-study-block__title">Technical Challenges</h2>
          <ul className="case-study-list">
            {project.challenges.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Card>

        <Card as="section" className="case-study-block">
          <h2 className="case-study-block__title">Key Decisions</h2>
          <ul className="case-study-list">
            {project.decisions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Card>

        <Card as="section" className="case-study-block">
          <h2 className="case-study-block__title">Lessons Learned</h2>
          <ul className="case-study-list">
            {project.lessons.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Card>

        <Card as="section" className="case-study-block case-study-block--full">
          <h2 className="case-study-block__title">Current Limitations &amp; Notes</h2>
          <ul className="case-study-list">
            {project.limitations.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Card>
      </div>

      <nav className="case-study-pager" aria-label="Case study pagination">
        {prevProject ? (
          <RouterLink
            to={`/projects/${prevProject.slug}`}
            className="ui-button ui-button--secondary ui-button--sm"
          >
            ← 0{prevProject.order} {prevProject.title}
          </RouterLink>
        ) : (
          <span />
        )}

        {nextProject && (
          <RouterLink
            to={`/projects/${nextProject.slug}`}
            className="ui-button ui-button--secondary ui-button--sm"
          >
            0{nextProject.order} {nextProject.title} →
          </RouterLink>
        )}
      </nav>
    </Section>
  );
}
