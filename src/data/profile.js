/**
 * Verified owner profile data (Stage 4 / FR-04).
 * Do not add unverified employment, metrics, or portrait assets.
 */
export const PROFILE = Object.freeze({
  name: 'Amruth C K',
  eyebrow: '01 / ABOUT',
  editorialHeading: 'Building practical software with curiosity and clarity.',
  biography:
    "I'm Amruth C K, an Artificial Intelligence and Machine Learning engineering student at Yenepoya Institute of Technology. I enjoy building practical web applications, exploring intelligent systems, and transforming real-world problems into useful digital solutions.",
  portrait: null, // Deliberate text-first layout until an owner-approved portrait is provided
  highlights: Object.freeze([
    Object.freeze({
      id: 'education',
      label: 'Academic Focus',
      value: 'B.E. in Artificial Intelligence & Machine Learning',
      detail: 'Yenepoya Institute of Technology',
    }),
    Object.freeze({
      id: 'approach',
      label: 'Problem-Solving Approach',
      value: 'User-centered & evidence-driven',
      detail: 'Breaking real-world problems into clear, maintainable web interfaces and reliable logic.',
    }),
    Object.freeze({
      id: 'interests',
      label: 'Current Direction',
      value: 'Full-stack web & applied AI',
      detail: 'Exploring how modern web interfaces and intelligent systems work together in practice.',
    }),
  ]),
});
