import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS, getProjectBySlug, validateProjects } from '../src/data/projects.js';
import { isSafeUrl } from '../src/utils/url.js';

test('PROJECTS contains the exact six approved projects in order', () => {
  assert.equal(PROJECTS.length, 6);
  assert.deepEqual(
    PROJECTS.map((p) => p.title),
    [
      'AgentGuard 2.0',
      'Digital Attendance System',
      'SlotSync',
      'CampusRedressal',
      'LinkGuard',
      'AI Resume Analyzer',
    ]
  );
  assert.equal(validateProjects(PROJECTS).valid, true);
});

test('getProjectBySlug resolves valid slugs and returns null for unknown slugs', () => {
  assert.equal(getProjectBySlug('agentguard-2-0')?.title, 'AgentGuard 2.0');
  assert.equal(getProjectBySlug('campusredressal')?.title, 'CampusRedressal');
  assert.equal(getProjectBySlug('aha'), null);
  assert.equal(getProjectBySlug('gradepilot'), null);
  assert.equal(getProjectBySlug(''), null);
});

test('all published repository and demo URLs pass URL safety validation', () => {
  for (const project of PROJECTS) {
    if (project.repositoryUrl) {
      assert.equal(isSafeUrl(project.repositoryUrl), true);
    }
    if (project.liveDemoUrl) {
      assert.equal(isSafeUrl(project.liveDemoUrl), true);
    }
  }
  const das = getProjectBySlug('digital-attendance-system');
  assert.equal(das.isPrivateRepo, true);
  assert.equal(das.repositoryUrl, null);
  assert.equal(das.liveDemoUrl, null);
});
