import test from 'node:test';
import assert from 'node:assert/strict';
import { NAV_ITEMS, resolveActiveSection } from '../src/utils/navigation.js';

test('NAV_ITEMS contains unique live section destinations without dead links', () => {
  const ids = NAV_ITEMS.map((item) => item.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.deepEqual(ids, [
    'home',
    'about',
    'skills',
    'projects',
    'services',
    'journey',
    'credentials',
    'contact',
  ]);
  for (const item of NAV_ITEMS) {
    assert.equal(item.href, `#${item.id}`);
    assert.ok(item.label.length > 0);
  }
});

test('resolveActiveSection handles empty input safely', () => {
  assert.equal(resolveActiveSection([], { scrollY: 0 }), 'home');
});

test('resolveActiveSection selects first section near the top', () => {
  const rects = [
    { id: 'home', top: 0, bottom: 700 },
    { id: 'about', top: 700, bottom: 1200 },
  ];
  assert.equal(
    resolveActiveSection(rects, { scrollY: 0, viewportHeight: 800, scrollHeight: 3000 }),
    'home'
  );
  assert.equal(
    resolveActiveSection(rects, { scrollY: 12, viewportHeight: 800, scrollHeight: 3000 }),
    'home'
  );
});

test('resolveActiveSection selects last section whose top passed reading line', () => {
  const rects = [
    { id: 'home', top: -1100, bottom: -400 },
    { id: 'about', top: -400, bottom: 50 },
    { id: 'skills', top: 50, bottom: 550 },
    { id: 'projects', top: 550, bottom: 1200 },
  ];
  assert.equal(
    resolveActiveSection(rects, { scrollY: 1100, viewportHeight: 800, scrollHeight: 3200, offset: 120 }),
    'skills'
  );
});

test('resolveActiveSection highlights final section when scrolled to bottom', () => {
  const rects = [
    { id: 'home', top: -2400, bottom: -1700 },
    { id: 'services', top: -100, bottom: 350 },
    { id: 'contact', top: 350, bottom: 600 },
  ];
  assert.equal(
    resolveActiveSection(rects, { scrollY: 2210, viewportHeight: 800, scrollHeight: 3000 }),
    'contact'
  );
});
