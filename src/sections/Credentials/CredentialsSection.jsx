import React, { useState } from 'react';
import {
  Badge,
  Button,
  Card,
  Dialog,
  EmptyState,
  Section,
  Tabs,
} from '../../components/ui/index.js';
import {
  CREDENTIAL_CATEGORIES,
  CREDENTIALS,
  filterCredentials,
} from '../../data/credentials.js';

const ZOOM_LEVELS = [1, 1.25, 1.5, 2];

/**
 * Interactive Credential Gallery — Option B (FR-10 / C15 / C16).
 * Renders category filters (All, Certificates, Workshops, Achievements, Hackathons),
 * an honest empty state when no verified documents are supplied, and an accessible
 * preview dialog with zoom controls, Escape-to-close, and focus restoration.
 */
export function CredentialsSection({ items = CREDENTIALS }) {
  const [category, setCategory] = useState('all');
  const [selected, setSelected] = useState(null);
  const [zoom, setZoom] = useState(1);

  if (!Array.isArray(items) || items.length === 0) {
    return null;
  }

  const visibleItems = filterCredentials(items, category);
  const activeCategoryLabel =
    CREDENTIAL_CATEGORIES.find((c) => c.id === category)?.label ?? 'All';

  const openPreview = (item) => {
    setZoom(1);
    setSelected(item);
  };

  const closePreview = () => {
    setSelected(null);
    setZoom(1);
  };

  return (
    <Section id="credentials" className="credentials-section">
      <div className="credentials-header">
        <p className="eyebrow">06 / CREDENTIALS</p>
        <h2 className="section-heading">Credentials &amp; achievements</h2>
        <p className="credentials-lead">
          Verified certificates, workshops, achievements, and hackathon records. Only owner-approved,
          privacy-reviewed documents are published here.
        </p>
      </div>

      <Tabs
        items={CREDENTIAL_CATEGORIES}
        value={category}
        onChange={setCategory}
        label="Filter credentials by category"
        mode="filter"
      >
        {visibleItems.length === 0 ? (
          <EmptyState
            title={
              category === 'all'
                ? 'No verified credentials published yet'
                : `No verified ${activeCategoryLabel.toLowerCase()} published yet`
            }
            description="Genuine certificates, workshop records, and hackathon credentials will appear here once owner-approved, privacy-redacted files are added."
          />
        ) : (
          <div className="credentials-grid">
            {visibleItems.map((item) => (
              <Card key={item.id} interactive className="credential-card">
                {item.thumbnailUrl && (
                  <div className="credential-card__thumb">
                    <img
                      src={item.thumbnailUrl}
                      alt={`${item.title} credential preview`}
                      loading="lazy"
                    />
                  </div>
                )}

                <div className="credential-card__body">
                  <div className="credential-card__meta">
                    <Badge variant="info">{item.category}</Badge>
                    <span className="credential-card__date">{item.issueDate}</span>
                  </div>

                  <h3 className="credential-card__title">{item.title}</h3>
                  <p className="credential-card__issuer">{item.issuer}</p>

                  <div className="credential-card__actions">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => openPreview(item)}
                    >
                      Preview
                    </Button>
                    {item.verificationUrl && (
                      <Button variant="ghost" size="sm" href={item.verificationUrl}>
                        Verify ↗
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </Tabs>

      <Dialog
        open={Boolean(selected)}
        onClose={closePreview}
        title={selected?.title ?? 'Credential preview'}
        footer={
          selected && (
            <>
              <div className="credential-zoom-controls" role="group" aria-label="Zoom controls">
                {ZOOM_LEVELS.map((level) => (
                  <button
                    key={level}
                    type="button"
                    className="ui-tabs__trigger"
                    aria-pressed={zoom === level}
                    onClick={() => setZoom(level)}
                  >
                    {level}×
                  </button>
                ))}
              </div>
              {selected.verificationUrl && (
                <Button variant="primary" size="sm" href={selected.verificationUrl}>
                  Open verification link ↗
                </Button>
              )}
            </>
          )
        }
      >
        {selected && (
          <div className="credential-preview">
            <p className="credential-preview__meta">
              Issued by <strong>{selected.issuer}</strong> · {selected.issueDate}
            </p>
            {selected.documentUrl && (
              <div className="credential-preview__viewport">
                <img
                  src={selected.documentUrl}
                  alt={selected.title}
                  style={{ transform: `scale(${zoom})`, transformOrigin: 'top center' }}
                />
              </div>
            )}
          </div>
        )}
      </Dialog>
    </Section>
  );
}
