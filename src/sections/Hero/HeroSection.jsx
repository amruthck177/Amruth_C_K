import React from 'react';
import { Button, Section } from '../../components/ui/index.js';
import { HeroOrb } from './HeroOrb.jsx';

/**
 * Split Cinematic Hero (FR-03 / C08).
 * Text & CTAs on the left, interactive React Bits Orb on the right.
 * Stacks vertically on mobile without obstructing text or actions.
 */
export function HeroSection() {
  return (
    <Section id="home" className="hero-section">
      <div className="hero-split">
        <div className="hero-content">
          <p className="eyebrow">ENGINEERING STUDENT / DEVELOPER</p>
          <h1 className="hero-title">
            Amruth C K<span className="hero-title__dot">.</span>
            <em className="hero-title__sub">Turning ideas into digital experiences.</em>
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
              Let&apos;s collaborate
            </Button>
          </div>
        </div>

        <div className="hero-visual">
          <HeroOrb />
        </div>
      </div>
    </Section>
  );
}
