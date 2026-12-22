import React, { useEffect, useState } from 'react';
import { Link as RouterLink } from 'react-router';
import { ServiceIcon } from '../../components/icons/ServiceIcons.jsx';
import { Button, Section } from '../../components/ui/index.js';
import { SERVICES } from '../../data/services.js';

function useReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    try {
      return Boolean(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined;
    }
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event) => setReduced(Boolean(event.matches));
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', handleChange);
      return () => mq.removeEventListener('change', handleChange);
    }
    return undefined;
  }, []);

  return reduced;
}

function ServicePanel({ service, reducedMotion }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handlePointerMove = (event) => {
    if (reducedMotion || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    const ry = (px - 0.5) * 8;   // subtle ±4deg horizontal tilt
    const rx = (0.5 - py) * 8;   // subtle ±4deg vertical tilt
    setTilt({
      rx: Number(rx.toFixed(2)),
      ry: Number(ry.toFixed(2)),
      gx: Math.round(px * 100),
      gy: Math.round(py * 100),
      active: true,
    });
  };

  const resetTilt = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  return (
    <article
      className="service-panel"
      data-tilting={tilt.active ? 'true' : 'false'}
      style={{
        '--tilt-rx': `${tilt.rx}deg`,
        '--tilt-ry': `${tilt.ry}deg`,
        '--glow-x': `${tilt.gx}%`,
        '--glow-y': `${tilt.gy}%`,
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
    >
      <div className="service-panel__glow" aria-hidden="true" />

      <div className="service-panel__header">
        <span className="service-panel__icon">
          <ServiceIcon id={service.id} />
        </span>
        <span className="service-panel__index">0{service.order}</span>
      </div>

      <h3 className="service-panel__title">{service.title}</h3>
      <p className="service-panel__desc">{service.description}</p>

      <div className="service-panel__section">
        <h4 className="service-panel__subheading">Deliverables</h4>
        <ul className="service-panel__deliverables">
          {service.deliverables.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      {service.relatedProjects.length > 0 && (
        <div className="service-panel__section">
          <h4 className="service-panel__subheading">Technical Examples</h4>
          <div className="service-panel__examples">
            {service.relatedProjects.map((example) => (
              <RouterLink
                key={example.slug}
                to={`/projects/${example.slug}`}
                className="service-example-link"
                aria-label={`View ${example.label} technical case study`}
              >
                {example.label} →
              </RouterLink>
            ))}
          </div>
        </div>
      )}

      <div className="service-panel__footer">
        <Button
          variant="secondary"
          size="sm"
          href={service.enquiryHref}
          aria-label={service.enquiryLabel}
          className="service-panel__cta"
        >
          Enquire →
        </Button>
      </div>
    </article>
  );
}

/**
 * 3D Service Panels Section (FR-08 / C13).
 * Displays all deliverables, examples, and enquiry actions cleanly without
 * requiring hover, with restrained desktop tilt and reduced-motion/touch fallback.
 */
export function ServicesSection() {
  const reducedMotion = useReducedMotion();

  return (
    <Section id="services" className="services-section">
      <div className="services-header">
        <p className="eyebrow">04 / SERVICES</p>
        <h2 className="section-heading">How I can help</h2>
        <p className="services-lead">
          Practical frontend and web development services. Scope, timeline, and deliverables are
          confirmed directly before starting.
        </p>
      </div>

      <div className="services-grid">
        {SERVICES.map((service) => (
          <ServicePanel key={service.id} service={service} reducedMotion={reducedMotion} />
        ))}
      </div>
    </Section>
  );
}
