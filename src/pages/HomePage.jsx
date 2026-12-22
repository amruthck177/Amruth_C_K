import React from 'react';
import { OpeningSequence } from '../sections/Opening/OpeningSequence.jsx';
import { HeroSection } from '../sections/Hero/HeroSection.jsx';
import { AboutSection } from '../sections/About/AboutSection.jsx';
import { SkillsSection } from '../sections/Skills/SkillsSection.jsx';
import { ProjectsSection } from '../sections/Projects/ProjectsSection.jsx';
import { Button, Card, Section } from '../components/ui/index.js';

const BASELINE_SERVICES = [
  'Responsive web pages',
  'Frontend bug fixes',
  'Landing page development',
];

export function HomePage() {
  return (
    <>
      <OpeningSequence />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />

      <Section id="services">
        <p className="eyebrow">04 / SERVICES</p>
        <h2 className="section-heading">How I can help</h2>
        <div className="card-grid">
          {BASELINE_SERVICES.map((service) => (
            <Card key={service} interactive>
              <h3 className="card-title">{service}</h3>
              <p>Scope and delivery agreed before starting.</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section id="contact" divided={false}>
        <p className="eyebrow">05 / CONTACT</p>
        <h2 className="section-heading">Explore my work on GitHub.</h2>
        <div className="actions-row">
          <Button variant="primary" href="https://github.com/amruthck177">
            GitHub profile ↗
          </Button>
        </div>
      </Section>
    </>
  );
}
