import React from 'react';
import { Link as RouterLink } from 'react-router';
import { Button, Card, Section } from '../../components/ui/index.js';
import {
  CONTACT_EMAIL,
  CONTACT_LINKS,
  RESUME_CONFIG,
  getVerifiedLinks,
} from '../../data/links.js';
import { isSafeUrl } from '../../utils/url.js';

/**
 * Cinematic Resume & Contact CTA — Option B (FR-11 / C17).
 * Displays the approved headline ("Have an idea? Let's make it happen."),
 * functional email enquiry action, verified LinkedIn & GitHub links,
 * and owner-approved resume preview, open-in-new-tab, and download actions.
 */
export function ContactSection() {
  const verifiedLinks = getVerifiedLinks(CONTACT_LINKS);
  const hasEmail = CONTACT_EMAIL.verified && isSafeUrl(CONTACT_EMAIL.url);
  const hasResume = RESUME_CONFIG.available && isSafeUrl(RESUME_CONFIG.pdfUrl);

  return (
    <Section id="contact" className="contact-section" divided={false}>
      <div className="contact-cta">
        <p className="eyebrow">06 / RESUME &amp; CONTACT</p>
        <h2 className="contact-cta__heading">Have an idea? Let&apos;s make it happen.</h2>
        <p className="contact-cta__lead">
          Open to software engineering internships, AI/ML roles, and focused frontend or full-stack
          web collaborations.
        </p>

        <div className="contact-grid">
          <Card as="div" className="contact-card">
            <span className="contact-card__eyebrow">Direct Enquiry &amp; Profiles</span>
            <h3 className="contact-card__title">Get in Touch</h3>
            <p className="contact-card__desc">
              Send an email enquiry directly for freelance or internship opportunities, connect on
              LinkedIn, or review public repositories on GitHub.
            </p>

            <div className="contact-links">
              {hasEmail && (
                <Button variant="primary" href={CONTACT_EMAIL.url}>
                  Email: {CONTACT_EMAIL.address}
                </Button>
              )}
              {verifiedLinks.map((link) => (
                <Button key={link.id} variant="secondary" href={link.url}>
                  {link.label} ↗
                </Button>
              ))}
            </div>
          </Card>

          {hasResume && (
            <Card as="div" className="contact-card">
              <span className="contact-card__eyebrow">Curriculum Vitae</span>
              <h3 className="contact-card__title">Resume</h3>
              <p className="contact-card__desc">
                Preview the approved PDF in-browser, open it in a new tab, or download a copy.
              </p>

              <div className="contact-links">
                <RouterLink to="/resume" className="ui-button ui-button--primary">
                  Preview resume
                </RouterLink>
                <Button variant="secondary" href={RESUME_CONFIG.pdfUrl} openInNewTab>
                  Open PDF ↗
                </Button>
                <a
                  href={RESUME_CONFIG.pdfUrl}
                  download={RESUME_CONFIG.fileName}
                  className="ui-button ui-button--ghost"
                >
                  Download Resume
                </a>
              </div>
            </Card>
          )}
        </div>
      </div>
    </Section>
  );
}
