/**
 * Approved freelancing services data (Stage 6 / FR-08).
 * No invented pricing, testimonials, client counts, guarantees, or
 * unverified Upwork/Fiverr links. All enquiry actions route to #contact.
 */

export const SERVICES = Object.freeze([
  Object.freeze({
    id: 'website-development',
    order: 1,
    title: 'Website Development',
    description:
      'Custom, semantic frontend and full-stack web applications built with React, modern CSS, and clean component architecture.',
    deliverables: [
      'Responsive multi-section or multi-route React/Vite web application',
      'Clean, maintainable source code with documented setup',
      'Cross-browser layout and keyboard accessibility checks',
    ],
    relatedProjects: [
      { label: 'CampusRedressal', slug: 'campusredressal' },
      { label: 'SlotSync', slug: 'slotsync' },
    ],
    enquiryHref: '#contact',
    enquiryLabel: 'Enquire about Website Development',
  }),
  Object.freeze({
    id: 'landing-page-development',
    order: 2,
    title: 'Landing Page Development',
    description:
      'Focused, fast-loading landing pages designed to communicate product value clearly and guide visitors toward a primary action.',
    deliverables: [
      'Structured hero, feature highlights, and clear call-to-action flow',
      'Optimized static assets and clean metadata setup',
      'Mobile-first layout without horizontal overflow',
    ],
    relatedProjects: [
      { label: 'LinkGuard', slug: 'linkguard' },
    ],
    enquiryHref: '#contact',
    enquiryLabel: 'Enquire about Landing Page Development',
  }),
  Object.freeze({
    id: 'portfolio-website-development',
    order: 3,
    title: 'Portfolio Website Development',
    description:
      'Personal brand and developer portfolios that present genuine projects, case studies, skills, and resume links with clarity.',
    deliverables: [
      'Data-driven project showcase and dedicated case study pages',
      'Light, dark, and system theme support with accessible controls',
      'Static deployment configuration and clean typography hierarchy',
    ],
    relatedProjects: [
      { label: 'AI Resume Analyzer', slug: 'ai-resume-analyzer' },
    ],
    enquiryHref: '#contact',
    enquiryLabel: 'Enquire about Portfolio Website Development',
  }),
  Object.freeze({
    id: 'responsive-web-design',
    order: 4,
    title: 'Responsive Web Design',
    description:
      'Adaptive layouts engineered to remain legible, touch-friendly, and overflow-free across mobile, tablet, and desktop viewports.',
    deliverables: [
      'Fluid typography, spacing tokens, and mobile navigation patterns',
      '44px+ touch targets and keyboard-accessible interactive controls',
      'Reduced-motion and graphics-fallback compatibility',
    ],
    relatedProjects: [
      { label: 'SlotSync', slug: 'slotsync' },
      { label: 'AI Resume Analyzer', slug: 'ai-resume-analyzer' },
    ],
    enquiryHref: '#contact',
    enquiryLabel: 'Enquire about Responsive Web Design',
  }),
  Object.freeze({
    id: 'website-ui-redesign',
    order: 5,
    title: 'Website UI Redesign',
    description:
      'Modernizing existing web interfaces with consistent design tokens, stronger visual hierarchy, and improved contrast.',
    deliverables: [
      'Audit of existing layout, spacing, and color-contrast issues',
      'Updated component styling and cohesive dark/light theme tokens',
      'Preserved core functionality during incremental UI upgrades',
    ],
    relatedProjects: [
      { label: 'AgentGuard 2.0', slug: 'agentguard-2-0' },
      { label: 'CampusRedressal', slug: 'campusredressal' },
    ],
    enquiryHref: '#contact',
    enquiryLabel: 'Enquire about Website UI Redesign',
  }),
  Object.freeze({
    id: 'frontend-bug-fixing',
    order: 6,
    title: 'Frontend Bug Fixing',
    description:
      'Diagnosing and resolving layout breaks, state/routing regressions, console errors, and accessibility defects in existing web apps.',
    deliverables: [
      'Root-cause diagnosis of CSS, React state, or routing issues',
      'Targeted, minimal fixes that preserve working behavior',
      'Verification notes across affected viewports and interactions',
    ],
    relatedProjects: [
      { label: 'LinkGuard', slug: 'linkguard' },
    ],
    enquiryHref: '#contact',
    enquiryLabel: 'Enquire about Frontend Bug Fixing',
  }),
]);
