import React from 'react';
import { Link as RouterLink } from 'react-router';
import { Button, EmptyState, Section } from '../components/ui/index.js';
import { RESUME_CONFIG } from '../data/links.js';
import { isSafeUrl } from '../utils/url.js';

/**
 * Dedicated Resume preview route (/resume).
 * Renders an inline PDF preview with open-in-new-tab, download actions,
 * and a secure fallback for browsers without inline PDF rendering.
 */
export function ResumePage() {
  const hasResume = RESUME_CONFIG.available && isSafeUrl(RESUME_CONFIG.pdfUrl);

  return (
    <Section id="resume-page" divided={false}>
      <RouterLink to="/" className="ui-link case-study-back">
        ← Back to homepage
      </RouterLink>

      <p className="eyebrow">CURRICULUM VITAE</p>
      <h1 className="case-study-title">Resume — Amruth C K</h1>

      {hasResume ? (
        <div className="resume-viewer">
          <div className="actions-row" style={{ marginTop: 'var(--space-6)' }}>
            <Button variant="primary" href={RESUME_CONFIG.pdfUrl} openInNewTab>
              Open PDF in new tab ↗
            </Button>
            <a
              href={RESUME_CONFIG.pdfUrl}
              download={RESUME_CONFIG.fileName}
              className="ui-button ui-button--secondary"
            >
              Download Resume
            </a>
          </div>

          <div className="resume-viewer__frame-wrap">
            <object
              data={RESUME_CONFIG.pdfUrl}
              type="application/pdf"
              className="resume-viewer__frame"
              aria-label="Amruth C K Resume PDF preview"
            >
              <EmptyState
                title="Inline PDF preview unavailable in this browser"
                description="Use the Open PDF in new tab or Download Resume buttons above to view the document."
                action={
                  <div className="actions-row" style={{ justifyContent: 'center', marginTop: 'var(--space-4)' }}>
                    <a
                      href={RESUME_CONFIG.pdfUrl}
                      download={RESUME_CONFIG.fileName}
                      className="ui-button ui-button--primary"
                    >
                      Download Resume
                    </a>
                  </div>
                }
              />
            </object>
          </div>
        </div>
      ) : (
        <div style={{ marginTop: 'var(--space-8)' }}>
          <EmptyState
            title="Resume unavailable"
            description="Return to the homepage or browse verified projects."
          />
        </div>
      )}
    </Section>
  );
}
