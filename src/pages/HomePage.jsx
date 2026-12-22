import React from 'react';
import { OpeningSequence } from '../sections/Opening/OpeningSequence.jsx';
import { HeroSection } from '../sections/Hero/HeroSection.jsx';
import { AboutSection } from '../sections/About/AboutSection.jsx';
import { SkillsSection } from '../sections/Skills/SkillsSection.jsx';
import { ProjectsSection } from '../sections/Projects/ProjectsSection.jsx';
import { ServicesSection } from '../sections/Services/ServicesSection.jsx';
import { JourneySection } from '../sections/Journey/JourneySection.jsx';
import { CredentialsSection } from '../sections/Credentials/CredentialsSection.jsx';
import { ContactSection } from '../sections/Contact/ContactSection.jsx';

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
      <ContactSection />
    </>
  );
}
