/**
 * Verified skills ecosystem data (Stage 4 / FR-05).
 * Separates technologies used in actual projects from those currently being learned.
 * No fabricated proficiency percentages or years-of-experience claims.
 */

export const SKILL_CLASSIFICATIONS = Object.freeze({
  USED: 'used',
  LEARNING: 'learning',
});

export const SKILL_CATEGORIES = Object.freeze([
  Object.freeze({ id: 'frontend', label: 'Frontend' }),
  Object.freeze({ id: 'backend', label: 'Backend' }),
  Object.freeze({ id: 'databases', label: 'Databases' }),
  Object.freeze({ id: 'ai-ml', label: 'AI / ML' }),
  Object.freeze({ id: 'tools', label: 'Developer Tools' }),
]);

export const SKILLS = Object.freeze([
  Object.freeze({
    id: 'html',
    name: 'HTML',
    shortLabel: 'HTML5',
    categoryId: 'frontend',
    classification: SKILL_CLASSIFICATIONS.USED,
    orbitRing: 'inner',
    evidence: 'Semantic document structure used across web applications and this portfolio.',
  }),
  Object.freeze({
    id: 'css',
    name: 'CSS',
    shortLabel: 'CSS3',
    categoryId: 'frontend',
    classification: SKILL_CLASSIFICATIONS.USED,
    orbitRing: 'inner',
    evidence: 'Responsive layouts, custom properties, and accessible styling used in web projects.',
  }),
  Object.freeze({
    id: 'javascript',
    name: 'JavaScript',
    shortLabel: 'JS',
    categoryId: 'frontend',
    classification: SKILL_CLASSIFICATIONS.USED,
    orbitRing: 'inner',
    evidence: 'Interactive client logic and state management used in web projects.',
  }),
  Object.freeze({
    id: 'react',
    name: 'React',
    shortLabel: 'React',
    categoryId: 'frontend',
    classification: SKILL_CLASSIFICATIONS.USED,
    orbitRing: 'inner',
    evidence: 'Component architecture used in AgentGuard 2.0, CampusRedressal, AI Resume Analyzer, and this portfolio.',
  }),
  Object.freeze({
    id: 'typescript',
    name: 'TypeScript',
    shortLabel: 'TS',
    categoryId: 'frontend',
    classification: SKILL_CLASSIFICATIONS.USED,
    orbitRing: 'inner',
    evidence: 'Typed React frontend used in AgentGuard 2.0.',
  }),
  Object.freeze({
    id: 'python',
    name: 'Python',
    shortLabel: 'Python',
    categoryId: 'backend',
    classification: SKILL_CLASSIFICATIONS.USED,
    orbitRing: 'outer',
    evidence: 'Backend APIs and solvers used in AgentGuard 2.0, SlotSync, and AI Resume Analyzer.',
  }),
  Object.freeze({
    id: 'fastapi',
    name: 'FastAPI',
    shortLabel: 'FastAPI',
    categoryId: 'backend',
    classification: SKILL_CLASSIFICATIONS.USED,
    orbitRing: 'outer',
    evidence: 'Python REST API backend used in AgentGuard 2.0 and AI Resume Analyzer.',
  }),
  Object.freeze({
    id: 'flask',
    name: 'Flask',
    shortLabel: 'Flask',
    categoryId: 'backend',
    classification: SKILL_CLASSIFICATIONS.USED,
    orbitRing: 'outer',
    evidence: 'Python web backend used in SlotSync timetable generator.',
  }),
  Object.freeze({
    id: 'nodejs-express',
    name: 'Node.js & Express',
    shortLabel: 'Express',
    categoryId: 'backend',
    classification: SKILL_CLASSIFICATIONS.USED,
    orbitRing: 'outer',
    evidence: 'REST API servers used in CampusRedressal and LinkGuard.',
  }),
  Object.freeze({
    id: 'mysql',
    name: 'MySQL',
    shortLabel: 'MySQL',
    categoryId: 'databases',
    classification: SKILL_CLASSIFICATIONS.USED,
    orbitRing: 'outer',
    evidence: 'Relational database modeling and SQL queries in academic & backend projects.',
  }),
  Object.freeze({
    id: 'mongodb',
    name: 'MongoDB',
    shortLabel: 'MongoDB',
    categoryId: 'databases',
    classification: SKILL_CLASSIFICATIONS.USED,
    orbitRing: 'outer',
    evidence: 'Document database with Mongoose used in CampusRedressal.',
  }),
  Object.freeze({
    id: 'sqlite',
    name: 'SQLite',
    shortLabel: 'SQLite',
    categoryId: 'databases',
    classification: SKILL_CLASSIFICATIONS.USED,
    orbitRing: 'outer',
    evidence: 'Embedded relational database used in SlotSync.',
  }),
  Object.freeze({
    id: 'ortools',
    name: 'OR-Tools (CP-SAT)',
    shortLabel: 'CP-SAT',
    categoryId: 'ai-ml',
    classification: SKILL_CLASSIFICATIONS.USED,
    orbitRing: 'outer',
    evidence: 'Constraint-programming solver used in SlotSync for clash-free scheduling.',
  }),
  Object.freeze({
    id: 'ai-ml-foundations',
    name: 'AI & ML Foundations',
    shortLabel: 'AI/ML',
    categoryId: 'ai-ml',
    classification: SKILL_CLASSIFICATIONS.LEARNING,
    orbitRing: 'outer',
    evidence: 'Core coursework in Artificial Intelligence & Machine Learning engineering.',
  }),
  Object.freeze({
    id: 'computer-vision-exploration',
    name: 'Facial Recognition & CV Concepts',
    shortLabel: 'CV',
    categoryId: 'ai-ml',
    classification: SKILL_CLASSIFICATIONS.LEARNING,
    orbitRing: 'outer',
    evidence: 'Explored in the Digital Attendance System academic mini-project (in development).',
  }),
  Object.freeze({
    id: 'git',
    name: 'Git',
    shortLabel: 'Git',
    categoryId: 'tools',
    classification: SKILL_CLASSIFICATIONS.USED,
    orbitRing: 'inner',
    evidence: 'Version control and branching workflow used across projects.',
  }),
  Object.freeze({
    id: 'github',
    name: 'GitHub',
    shortLabel: 'GitHub',
    categoryId: 'tools',
    classification: SKILL_CLASSIFICATIONS.USED,
    orbitRing: 'outer',
    evidence: 'Repository hosting and project collaboration.',
  }),
]);

/**
 * Filters skills by classification ('all' | 'used' | 'learning') and groups
 * them by SKILL_CATEGORIES, omitting empty categories.
 *
 * @param {'all' | 'used' | 'learning'} filter
 */
export function getGroupedSkills(filter = 'all') {
  const filtered =
    filter === 'all'
      ? SKILLS
      : SKILLS.filter((skill) => skill.classification === filter);

  return SKILL_CATEGORIES.map((category) => ({
    ...category,
    items: filtered.filter((skill) => skill.categoryId === category.id),
  })).filter((group) => group.items.length > 0);
}
