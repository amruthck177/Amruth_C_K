import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AckLogo } from '../../components/branding/AckLogo.jsx';
import { OPENING_DURATION_MS, markOpeningSeen, shouldShowOpening } from '../../utils/opening.js';

function getSafeSessionStorage() {
  if (typeof window === 'undefined') return null;
  try {
    return window.sessionStorage;
  } catch {
    return null;
  }
}

function getPrefersReducedMotion() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  try {
    return Boolean(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  } catch {
    return false;
  }
}

/**
 * Signature Hybrid Opening Sequence (FR-01 / C06):
 * 0.0–0.6s: Liquid metal formation (F)
 * 0.6–1.2s: Electric-blue energy ignition (H)
 * 1.2–1.8s: Gravitational ring emergence (G)
 * 1.8–2.2s: Smooth dissolve into the Hero Orb
 *
 * Non-blocking: plays once per browsing session, skips immediately under
 * prefers-reduced-motion, provides a visible keyboard-accessible Skip button
 * and Escape shortcut, and never blocks homepage content on error.
 */
export function OpeningSequence() {
  const [visible, setVisible] = useState(() =>
    shouldShowOpening({
      storage: getSafeSessionStorage(),
      prefersReducedMotion: getPrefersReducedMotion(),
    })
  );
  const [phase, setPhase] = useState('forming');
  const skipButtonRef = useRef(null);

  const dismiss = useCallback(() => {
    markOpeningSeen(getSafeSessionStorage());
    setVisible(false);
  }, []);

  useEffect(() => {
    if (!visible) return undefined;

    // Re-check reduced motion on mount in case environment changed
    if (getPrefersReducedMotion()) {
      dismiss();
      return undefined;
    }

    skipButtonRef.current?.focus();

    const tIgnite = window.setTimeout(() => setPhase('igniting'), 600);
    const tRing = window.setTimeout(() => setPhase('emerging'), 1200);
    const tExit = window.setTimeout(() => setPhase('exiting'), 1800);
    const tDone = window.setTimeout(dismiss, OPENING_DURATION_MS);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        dismiss();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(tIgnite);
      window.clearTimeout(tRing);
      window.clearTimeout(tExit);
      window.clearTimeout(tDone);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [visible, dismiss]);

  if (!visible) {
    return null;
  }

  return (
    <div
      className="opening-overlay"
      data-phase={phase}
      role="region"
      aria-label="Portfolio introduction animation"
    >
      <div className="opening-stage" aria-hidden="true">
        {/* G: Gravitational ring */}
        <div className="opening-ring opening-ring--outer" />
        <div className="opening-ring opening-ring--inner" />

        {/* H: Electric energy ignition */}
        <div className="opening-energy" />

        {/* F: Liquid metal formation + ACK wordmark */}
        <div className="opening-particles">
          <span className="opening-particle opening-particle--1" />
          <span className="opening-particle opening-particle--2" />
          <span className="opening-particle opening-particle--3" />
          <span className="opening-particle opening-particle--4" />
          <span className="opening-particle opening-particle--5" />
          <span className="opening-particle opening-particle--6" />
        </div>

        <div className="opening-brand">
          <AckLogo size="lg" variant="dark" decorative />
        </div>
      </div>

      <button
        ref={skipButtonRef}
        type="button"
        className="opening-skip"
        onClick={dismiss}
      >
        Skip intro
      </button>
    </div>
  );
}
