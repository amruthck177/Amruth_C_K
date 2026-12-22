/**
 * Academic journey timeline records (Stage 7 / FR-09).
 * Verification notes are tracked in docs/ rather than displayed on the public UI.
 */

export const JOURNEY_MILESTONES = Object.freeze([
  Object.freeze({
    id: 'sslc-2022',
    order: 1,
    stage: 'SSLC',
    institution: 'St Joseph High Primary School',
    qualification: 'Secondary School Leaving Certificate (SSLC)',
    period: 'Completed 2022',
    status: 'Completed',
    badgeVariant: 'info',
    description:
      'Completed secondary school education prior to pre-university studies.',
    logoUrl: null,
  }),
  Object.freeze({
    id: 'puc-2024',
    order: 2,
    stage: 'Pre-University (PUC)',
    institution: 'Amrutha Institute of Technology',
    qualification: 'Pre-University Course (PUC)',
    period: 'Completed 2024',
    status: 'Completed',
    badgeVariant: 'info',
    description:
      'Completed pre-university education before entering undergraduate engineering studies.',
    logoUrl: null,
  }),
  Object.freeze({
    id: 'engineering-2024-2028',
    order: 3,
    stage: 'Engineering',
    institution: 'Yenepoya Institute of Technology',
    qualification: 'Engineering — Artificial Intelligence and Machine Learning',
    period: '2024 – Expected 2028',
    status: 'In progress',
    badgeVariant: 'info',
    description:
      'Undergraduate engineering studies focused on Artificial Intelligence, Machine Learning, and practical full-stack software development.',
    logoUrl: null,
  }),
]);
