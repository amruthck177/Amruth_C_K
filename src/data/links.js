import { isSafeUrl } from '../utils/url.js';

/**
 * Verified professional links and resume configuration (Stage 8 / FR-11).
 * Personal phone number is intentionally omitted.
 */

export const RESUME_CONFIG = Object.freeze({
  available: true,
  pdfUrl: '/assets/resume/amruth-ck-resume.pdf',
  fileName: 'amruth-ck-resume.pdf',
  lastUpdated: '2026-12-26',
});

export const CONTACT_EMAIL = Object.freeze({
  id: 'email',
  label: 'Email',
  address: 'amruthck123@gmail.com',
  url: 'mailto:amruthck123@gmail.com?subject=Portfolio%20Enquiry%20%E2%80%94%20Amruth%20C%20K',
  verified: true,
});

export const CONTACT_LINKS = Object.freeze([
  Object.freeze({
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'linkedin.com/in/amruthck22',
    description: 'Connect for internships, engineering roles, and professional networking.',
    url: 'https://www.linkedin.com/in/amruthck22/',
    verified: true,
    isDirectMessaging: true,
  }),
  Object.freeze({
    id: 'github',
    label: 'GitHub',
    handle: 'github.com/amruthck177',
    description: 'Inspect public source code, repositories, and commit history.',
    url: 'https://github.com/amruthck177',
    verified: true,
    isDirectMessaging: false,
  }),
]);

/**
 * Returns only verified links whose URLs pass allow-list validation.
 *
 * @param {readonly object[]} links
 */
export function getVerifiedLinks(links = CONTACT_LINKS) {
  if (!Array.isArray(links)) return [];
  return links.filter((item) => item && item.verified === true && isSafeUrl(item.url));
}
