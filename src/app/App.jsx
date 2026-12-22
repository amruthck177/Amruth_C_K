import React from 'react';
import { ThemeProvider } from '../components/theme/ThemeProvider.jsx';
import { FloatingNavbar } from '../components/layout/FloatingNavbar.jsx';
import { OpeningSequence } from '../sections/Opening/OpeningSequence.jsx';
import { HeroSection } from '../sections/Hero/HeroSection.jsx';
import { AboutSection } from '../sections/About/AboutSection.jsx';
import { SkillsSection } from '../sections/Skills/SkillsSection.jsx';
import { Badge, Button, Card, Container, Link, Section } from '../components/ui/index.js';

const BASELINE_PROJECTS = [
  {
    name: 'CampusRedressal',
    status: 'Deployed project',
    badgeVariant: 'info',
    desc: 'A student grievance web application with complaint submission and community engagement.',
    url: 'https://campusredressal.vercel.app/',
  },
  {
    name: 'Digital Attendance System',
    status: 'In development',
    badgeVariant: 'warning',
    desc: 'An academic project exploring barcode scanning, face recognition and attendance records.',
  },
  {
    name: 'Aha',
    status: 'Hackathon project · in development',
    badgeVariant: 'warning',
    desc: 'An adaptive AI learning mentor concept focused on document-based learning and quizzes.',
  },
];

const BASELINE_SERVICES = [
  'Responsive web pages',
  'Frontend bug fixes',
  'Landing page development',
];

export function App() {
  return (
    <ThemeProvider>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <OpeningSequence />
      <FloatingNavbar />

      <main id="main-content">
        <HeroSection />

        <AboutSection />

        <SkillsSection />

        <Section id="projects">
          <p className="eyebrow">03 / PROJECTS</p>
          <h2 className="section-heading">Selected work</h2>
          <div className="card-grid">
            {BASELINE_PROJECTS.map((project, index) => (
              <Card key={project.name} interactive>
                <div className="card-meta">
                  <span className="card-number">0{index + 1}</span>
                  <Badge variant={project.badgeVariant}>{project.status}</Badge>
                </div>
                <h3 className="card-title">{project.name}</h3>
                <p>{project.desc}</p>
                {project.url && (
                  <Link href={project.url} className="card-footer-link">
                    Visit project ↗
                  </Link>
                )}
              </Card>
            ))}
          </div>
        </Section>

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
      </main>

      <footer className="site-footer">
        <Container>Amruth C K · Portfolio</Container>
      </footer>
    </ThemeProvider>
  );
}
