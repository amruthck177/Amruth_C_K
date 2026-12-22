import React, { useEffect, useRef, useState } from 'react';
import { AckLogo } from '../../components/branding/AckLogo.jsx';
import { TechIcon } from '../../components/icons/TechIcons.jsx';
import { Badge, Card, Section, Tabs, Tooltip } from '../../components/ui/index.js';
import { SKILL_CLASSIFICATIONS, SKILLS, getGroupedSkills } from '../../data/skills.js';

const FILTER_TABS = [
  { id: 'all', label: 'All skills' },
  { id: SKILL_CLASSIFICATIONS.USED, label: 'Used in projects' },
  { id: SKILL_CLASSIFICATIONS.LEARNING, label: 'Currently learning' },
];

function getInitialReducedMotion() {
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
 * Hybrid Cinematic Skills Ecosystem (FR-05 / C10).
 * Orbiting technology icons around metallic ACK at the center, paired with
 * organized skill categories, Used/Learning badges, pause control, and
 * reduced-motion / mobile static fallback.
 */
export function SkillsSection() {
  const [filter, setFilter] = useState('all');
  const [paused, setPaused] = useState(() => getInitialReducedMotion());
  const [inView, setInView] = useState(true);
  const orbitRef = useRef(null);

  // Pause decorative orbit when offscreen to avoid unnecessary GPU/compositor work
  useEffect(() => {
    const el = orbitRef.current;
    if (!el || typeof IntersectionObserver !== 'function') return undefined;

    const observer = new IntersectionObserver((entries) => {
      setInView(entries.some((entry) => entry.isIntersecting));
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Sync with OS prefers-reduced-motion changes
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined;
    }
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event) => {
      if (event.matches) setPaused(true);
    };
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', handleChange);
      return () => mq.removeEventListener('change', handleChange);
    }
    return undefined;
  }, []);

  const grouped = getGroupedSkills(filter);
  const innerSkills = SKILLS.filter((s) => s.orbitRing === 'inner');
  const outerSkills = SKILLS.filter((s) => s.orbitRing === 'outer');
  const isAnimating = !paused && inView;

  const renderOrbitNode = (skill, index, total, ringClass) => {
    const angleDeg = Math.round((360 / total) * index);
    const matchesFilter = filter === 'all' || skill.classification === filter;
    const statusText =
      skill.classification === SKILL_CLASSIFICATIONS.USED
        ? 'Used in projects'
        : 'Currently learning';

    return (
      <div
        key={skill.id}
        className={`skills-orbit__slot ${ringClass}`}
        style={{ '--orbit-angle': `${angleDeg}deg` }}
      >
        <Tooltip content={`${skill.name} · ${statusText}`}>
          <button
            type="button"
            className="skills-orbit__node"
            data-highlighted={matchesFilter ? 'true' : 'false'}
            aria-label={`${skill.name} (${statusText})`}
          >
            <TechIcon id={skill.id} />
            <span className="skills-orbit__node-label">{skill.shortLabel}</span>
          </button>
        </Tooltip>
      </div>
    );
  };

  return (
    <Section id="skills" className="skills-section">
      <div className="skills-header">
        <div>
          <p className="eyebrow">02 / SKILLS</p>
          <h2 className="section-heading">Tools &amp; technologies</h2>
        </div>

        <button
          type="button"
          className="skills-motion-toggle"
          aria-pressed={paused}
          onClick={() => setPaused((prev) => !prev)}
        >
          {paused ? 'Resume orbit' : 'Pause orbit'}
        </button>
      </div>

      <div className="skills-ecosystem">
        <div
          ref={orbitRef}
          className="skills-orbit"
          data-animating={isAnimating ? 'true' : 'false'}
          aria-label="Interactive orbiting technology ecosystem around ACK"
        >
          <div className="skills-orbit__ring skills-orbit__ring--outer" aria-hidden="true" />
          <div className="skills-orbit__ring skills-orbit__ring--inner" aria-hidden="true" />

          <div className="skills-orbit__center">
            <AckLogo size="sm" decorative />
          </div>

          <div className="skills-orbit__track skills-orbit__track--inner">
            {innerSkills.map((skill, idx) =>
              renderOrbitNode(skill, idx, innerSkills.length, 'skills-orbit__slot--inner')
            )}
          </div>

          <div className="skills-orbit__track skills-orbit__track--outer">
            {outerSkills.map((skill, idx) =>
              renderOrbitNode(skill, idx, outerSkills.length, 'skills-orbit__slot--outer')
            )}
          </div>
        </div>

        <div className="skills-categories">
          <Tabs
            items={FILTER_TABS}
            value={filter}
            onChange={setFilter}
            label="Filter skills by experience"
            mode="filter"
          >
            <div className="skills-groups">
              {grouped.map((group) => (
                <Card key={group.id} as="div" className="skills-group-card">
                  <h3 className="skills-group-card__title">{group.label}</h3>
                  <ul className="skills-list">
                    {group.items.map((skill) => {
                      const isUsed = skill.classification === SKILL_CLASSIFICATIONS.USED;
                      return (
                        <li key={skill.id} className="skills-list__item">
                          <div className="skills-list__top">
                            <span className="skills-list__name">
                              <TechIcon id={skill.id} />
                              <span>{skill.name}</span>
                            </span>
                            <Badge variant={isUsed ? 'info' : 'warning'}>
                              {isUsed ? 'Used in projects' : 'Currently learning'}
                            </Badge>
                          </div>
                          <p className="skills-list__evidence">{skill.evidence}</p>
                        </li>
                      );
                    })}
                  </ul>
                </Card>
              ))}
            </div>
          </Tabs>
        </div>
      </div>
    </Section>
  );
}
