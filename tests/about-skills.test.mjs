import test from 'node:test';
import assert from 'node:assert/strict';
import { PROFILE } from '../src/data/profile.js';
import {
  SKILL_CATEGORIES,
  SKILL_CLASSIFICATIONS,
  SKILLS,
  getGroupedSkills,
} from '../src/data/skills.js';

test('PROFILE contains owner-approved name, institution, and biography without portrait', () => {
  assert.equal(PROFILE.name, 'Amruth C K');
  assert.match(PROFILE.biography, /Amruth C K/);
  assert.match(PROFILE.biography, /Yenepoya Institute of Technology/);
  assert.match(PROFILE.biography, /Artificial Intelligence and Machine Learning/);
  assert.equal(PROFILE.portrait, null);
});

test('SKILLS records have unique IDs, valid categories, and valid classifications', () => {
  const ids = SKILLS.map((s) => s.id);
  assert.equal(new Set(ids).size, ids.length);

  const validCats = new Set(SKILL_CATEGORIES.map((c) => c.id));
  const validClasses = new Set(Object.values(SKILL_CLASSIFICATIONS));

  for (const skill of SKILLS) {
    assert.ok(validCats.has(skill.categoryId), `Invalid category ${skill.categoryId}`);
    assert.ok(validClasses.has(skill.classification), `Invalid classification ${skill.classification}`);
    assert.ok(skill.evidence.length > 0, `Missing evidence for ${skill.id}`);
  }
});

test('getGroupedSkills filters accurately between all, used, and learning', () => {
  const allGroups = getGroupedSkills('all');
  const usedGroups = getGroupedSkills(SKILL_CLASSIFICATIONS.USED);
  const learningGroups = getGroupedSkills(SKILL_CLASSIFICATIONS.LEARNING);

  const countItems = (groups) => groups.reduce((acc, g) => acc + g.items.length, 0);

  assert.equal(countItems(allGroups), SKILLS.length);
  assert.ok(countItems(usedGroups) > 0);
  assert.ok(countItems(learningGroups) > 0);
  assert.equal(countItems(usedGroups) + countItems(learningGroups), SKILLS.length);

  for (const group of usedGroups) {
    assert.ok(group.items.every((item) => item.classification === SKILL_CLASSIFICATIONS.USED));
  }
  for (const group of learningGroups) {
    assert.ok(group.items.every((item) => item.classification === SKILL_CLASSIFICATIONS.LEARNING));
  }
});
