import React from 'react';
import { ThemeProvider } from '../components/theme/ThemeProvider.jsx';
import { ThemeSwitcher } from '../components/theme/ThemeSwitcher.jsx';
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

const BASELINE_SKILLS = [
  'HTML',
  'CSS',
  'JavaScript',
  'React',
  'Python',
  'Flask',
  'MySQL',
  'Git',
  'GitHub',
];

const BASELINE_SERVICES = [
  'Responsive web pages',
  'Frontend bug fixes',
  'Landing page development',
];

const NAV_ITEMS = ['About', 'Skills', 'Projects', 'Services', 'Contact'];

export function App() {
  return (
    <ThemeProvider>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <header className="site-header">
        <Container className="site-header__inner">
          <a className="site-brand" href="#home">
            AC<span className="site-brand__dot">.</span>
          </a>

          <div className="site-header__controls">
            <nav className="site-nav" aria-label="Main navigation">
              {NAV_ITEMS.map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`}>
                  {item}
                </a>
              ))}
            </nav>
            <ThemeSwitcher />
          </div>
        </Container>
      </header>

      <main id="main-content">
        <Section id="home" className="hero-section">
          <p className="eyebrow">ENGINEERING STUDENT / DEVELOPER</p>
          <h1 className="hero-title">
            Amruth C K<span className="hero-title__dot">.</span>
            <em className="hero-title__sub">Building useful digital experiences.</em>
          </h1>
          <p className="hero-lead">
            I explore web development and AI through practical projects, with a focus on clear
            interfaces and reliable functionality.
          </p>
          <div className="actions-row">
            <Button variant="primary" href="#projects">
              Explore my work
            </Button>
            <Button variant="secondary" href="#contact">
              Get in touch
            </Button>
          </div>
        </Section>

        <Section id="about">
          <p className="eyebrow">01 / ABOUT</p>
          <h2 className="section-heading">Learning by building.</h2>
          <p>
            I am an engineering student developing my skills through independent and academic
            software projects. I enjoy turning real problems into practical web applications.
          </p>
        </Section>

        <Section id="skills">
          <p className="eyebrow">02 / SKILLS</p>
          <h2 className="section-heading">Tools I work with</h2>
          <div className="tags-row">
            {BASELINE_SKILLS.map((skill) => (
              <span key={skill} className="skill-tag">
                {skill}
              </span>
            ))}
          </div>
        </Section>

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
