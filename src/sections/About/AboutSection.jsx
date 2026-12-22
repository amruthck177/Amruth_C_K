import React from 'react';
import { Card, Section } from '../../components/ui/index.js';
import { PROFILE } from '../../data/profile.js';

/**
 * Cinematic Editorial About Section (FR-04 / C09).
 * Uses a deliberate text-first editorial layout when no approved portrait is
 * supplied, preserving genuine biography and academic details.
 */
export function AboutSection() {
  const hasPortrait = Boolean(PROFILE.portrait);

  return (
    <Section id="about" className="about-section">
      <p className="eyebrow">{PROFILE.eyebrow}</p>

      <div className={hasPortrait ? 'about-editorial about-editorial--with-media' : 'about-editorial'}>
        <div className="about-editorial__lead">
          <h2 className="about-editorial__headline">{PROFILE.editorialHeading}</h2>
          <p className="about-editorial__bio">{PROFILE.biography}</p>
        </div>

        <div className="about-editorial__details">
          {PROFILE.highlights.map((item) => (
            <Card key={item.id} as="div" className="about-highlight">
              <span className="about-highlight__label">{item.label}</span>
              <h3 className="about-highlight__value">{item.value}</h3>
              <p className="about-highlight__detail">{item.detail}</p>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  );
}
