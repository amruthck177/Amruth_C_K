import React, { useCallback, useRef, useState } from 'react';
import { Link as RouterLink } from 'react-router';
import { Badge, Button, IconButton, Link, Section } from '../../components/ui/index.js';
import { PROJECTS } from '../../data/projects.js';

/**
 * Maps a project index relative to the active index into a stacked 3D slot.
 */
function getCardSlot(index, activeIndex, total) {
  if (index === activeIndex) return 'center';
  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;
  if (index === prevIndex) return 'prev';
  if (index === nextIndex) return 'next';
  return 'hidden';
}

/**
 * 3D Stacked Project Gallery (FR-06 / C11).
 * Supports previous/next controls, direct index pills, keyboard Left/Right/Home/End,
 * touch swipe, and reduced-motion static selection without traps on hidden cards.
 */
export function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartXRef = useRef(null);
  const total = PROJECTS.length;

  const goTo = useCallback(
    (index) => {
      setActiveIndex(((index % total) + total) % total);
    },
    [total]
  );

  const goPrev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);
  const goNext = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);

  const handleStageKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goPrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goNext();
    } else if (event.key === 'Home') {
      event.preventDefault();
      goTo(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      goTo(total - 1);
    }
  };

  const handleTouchStart = (event) => {
    touchStartXRef.current = event.touches?.[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event) => {
    if (touchStartXRef.current === null) return;
    const endX = event.changedTouches?.[0]?.clientX;
    if (typeof endX === 'number') {
      const delta = endX - touchStartXRef.current;
      if (delta > 45) goPrev();
      else if (delta < -45) goNext();
    }
    touchStartXRef.current = null;
  };

  const activeProject = PROJECTS[activeIndex];

  return (
    <Section id="projects" className="projects-section">
      <div className="projects-header">
        <div>
          <p className="eyebrow">03 / PROJECTS</p>
          <h2 className="section-heading">Selected work</h2>
        </div>

        <RouterLink to="/projects" className="ui-link projects-all-link">
          View all {total} projects →
        </RouterLink>
      </div>

      <div
        className="project-gallery"
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured projects gallery"
        onKeyDown={handleStageKeyDown}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="project-gallery__stage">
          {PROJECTS.map((project, index) => {
            const slot = getCardSlot(index, activeIndex, total);
            const isCenter = slot === 'center';
            const isHidden = slot === 'hidden';

            return (
              <article
                key={project.id}
                className="project-stack-card"
                data-slot={slot}
                aria-hidden={!isCenter}
                inert={!isCenter}
              >
                <div className="project-stack-card__visual">
                  <div className="project-stack-card__visual-top">
                    <span className="project-stack-card__index">
                      0{project.order} / 0{total}
                    </span>
                    <Badge variant={project.badgeVariant}>{project.status}</Badge>
                  </div>
                  <p className="project-stack-card__tagline">{project.tagline}</p>
                  <span className="project-stack-card__preview-note">
                    {project.isPrivateRepo
                      ? 'Private academic repository · high-level case study'
                      : 'Verified repository · text-first preview'}
                  </span>
                </div>

                <div className="project-stack-card__body">
                  <h3 className="project-stack-card__title">{project.title}</h3>
                  <p className="project-stack-card__desc">{project.shortDescription}</p>

                  <ul className="project-stack-card__tech" aria-label="Technology stack">
                    {project.technologies.slice(0, 5).map((tech) => (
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
                </div>
              </article>
            );
          })}
        </div>

        <div className="project-gallery__controls">
          <div className="project-gallery__arrows">
            <IconButton label="Previous project" onClick={goPrev}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </IconButton>

            <span className="project-gallery__counter" aria-live="polite">
              0{activeIndex + 1} / 0{total} — {activeProject.title}
            </span>

            <IconButton label="Next project" onClick={goNext}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </IconButton>
          </div>

          <div className="project-gallery__dots" role="group" aria-label="Select featured project">
            {PROJECTS.map((project, index) => {
              const isSelected = index === activeIndex;
              return (
                <button
                  key={project.id}
                  type="button"
                  className="project-gallery__dot"
                  aria-pressed={isSelected}
                  aria-label={`Show ${project.title}`}
                  onClick={() => goTo(index)}
                >
                  0{project.order}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </Section>
  );
}
