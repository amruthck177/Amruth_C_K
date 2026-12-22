import React, { Component, useCallback, useEffect, useState } from 'react';
import { useTheme } from '../../components/theme/ThemeProvider.jsx';
import { Orb } from '../../components/animations/Orb.jsx';

class OrbErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError?.();
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function StaticOrbFallback({ theme }) {
  return (
    <div
      className="hero-orb__fallback"
      data-theme-variant={theme}
      aria-hidden="true"
    >
      <div className="hero-orb__halo" />
      <div className="hero-orb__ring" />
      <div className="hero-orb__core" />
    </div>
  );
}

/**
 * Hero Orb wrapper (C07 / FR-03).
 * Renders React Bits WebGL2 Orb with midnight-navy/electric-blue colors,
 * responsive sizing, and automatic static fallback when WebGL2 is unavailable,
 * fails, or loses context.
 */
export function HeroOrb() {
  const { resolvedTheme } = useTheme();
  const [useFallback, setUseFallback] = useState(false);

  const handleFallback = useCallback(() => {
    setUseFallback(true);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const testCanvas = document.createElement('canvas');
      const gl = testCanvas.getContext('webgl2');
      if (!gl) {
        setUseFallback(true);
      }
    } catch {
      setUseFallback(true);
    }
  }, []);

  const isLight = resolvedTheme === 'light';
  const orbColors = isLight
    ? ['#1D4ED8', '#38BDF8', '#0F172A']
    : ['#2563EB', '#38BDF8', '#0B1426'];
  const backgroundColor = isLight ? '#F8FAFC' : '#030711';

  const fallbackNode = <StaticOrbFallback theme={resolvedTheme} />;

  return (
    <div
      className="hero-orb"
      data-orb-mode={useFallback ? 'fallback' : 'webgl'}
      aria-hidden="true"
    >
      {useFallback ? (
        fallbackNode
      ) : (
        <OrbErrorBoundary fallback={fallbackNode} onError={handleFallback}>
          <Orb
            colors={orbColors}
            backgroundColor={backgroundColor}
            size={0.94}
            glow={isLight ? 0.95 : 1.15}
            bleed={1.0}
            wobble={0.9}
            highlight={1.1}
            trail={1.0}
            hoverIntensity={0.85}
            rotateOnHover
            followCursor
            clickPulse
            intro={false}
            onFallback={handleFallback}
          />
        </OrbErrorBoundary>
      )}
    </div>
  );
}
