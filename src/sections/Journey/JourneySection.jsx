import React, { useEffect, useRef, useState } from 'react';
import { Badge, Card, Section } from '../../components/ui/index.js';
import { JOURNEY_MILESTONES } from '../../data/journey.js';

/**
 * Cinematic Academic Timeline — Option A (FR-09 / C14).
 * Chronological ordered list with restrained scroll-linked milestone reveal
 * and immediate visibility under prefers-reduced-motion.
 */
export function JourneySection() {
  const listRef = useRef(null);
  const [revealedIds, setRevealedIds] = useState(() => new Set());

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver !== 'function') {
      setRevealedIds(new Set(JOURNEY_MILESTONES.map((m) => m.id)));
      return undefined;
    }

    const items = listRef.current?.querySelectorAll('[data-milestone-id]') ?? [];
    const revealVisible = () => {
      const vh = window.innerHeight || 800;
      items.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= vh - 20) {
          const id = el.getAttribute('data-milestone-id');
          if (id) {
            setRevealedIds((prev) => {
              if (prev.has(id)) return prev;
              const next = new Set(prev);
              next.add(id);
              return next;
            });
          }
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-milestone-id');
            if (id) {
              setRevealedIds((prev) => {
                if (prev.has(id)) return prev;
                const next = new Set(prev);
                next.add(id);
                return next;
              });
            }
          }
        });
      },
      { threshold: 0.05 }
    );

    items.forEach((el) => observer.observe(el));
    revealVisible();
    window.addEventListener('scroll', revealVisible, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', revealVisible);
    };
  }, []);

  return (
    <Section id="journey" className="journey-section">
      <div className="journey-header">
        <p className="eyebrow">05 / JOURNEY</p>
        <h2 className="section-heading">Academic timeline</h2>
        <p className="journey-lead">
          Educational progression from school and pre-university studies to undergraduate AI &amp;
          Machine Learning engineering.
        </p>
      </div>

      <ol ref={listRef} className="journey-timeline">
        {JOURNEY_MILESTONES.map((milestone) => {
          const isRevealed = revealedIds.has(milestone.id);
          return (
            <li
              key={milestone.id}
              data-milestone-id={milestone.id}
              data-revealed={isRevealed ? 'true' : 'false'}
              className="journey-milestone"
            >
              <div className="journey-milestone__marker" aria-hidden="true">
                <span className="journey-milestone__dot" />
              </div>

              <Card as="div" className="journey-milestone__card">
                <div className="journey-milestone__top">
                  <span className="journey-milestone__period">{milestone.period}</span>
                  <Badge variant={milestone.badgeVariant}>{milestone.status}</Badge>
                </div>

                <span className="journey-milestone__stage">{milestone.stage}</span>
                <h3 className="journey-milestone__institution">{milestone.institution}</h3>
                <p className="journey-milestone__qual">{milestone.qualification}</p>
                <p className="journey-milestone__desc">{milestone.description}</p>
              </Card>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
