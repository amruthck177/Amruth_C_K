import React from 'react';
import { OpeningSequence } from '../sections/Opening/OpeningSequence.jsx';
import { HeroSection } from '../sections/Hero/HeroSection.jsx';
import { AboutSection } from '../sections/About/AboutSection.jsx';
import { SkillsSection } from '../sections/Skills/SkillsSection.jsx';
import { ProjectsSection } from '../sections/Projects/ProjectsSection.jsx';
import { ServicesSection } from '../sections/Services/ServicesSection.jsx';
import { JourneySection } from '../sections/Journey/JourneySection.jsx';
import { CredentialsSection } from '../sections/Credentials/CredentialsSection.jsx';
import { Button, Section } from '../components/ui/index.js';

export function HomePage() {
  return (
    <>
      <OpeningSequence />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ServicesSection />
      <JourneySection />
      <CredentialsSection />

      <Section id="contact" divided={false}>
        <p className="eyebrow">07 / CONTACT</p>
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
