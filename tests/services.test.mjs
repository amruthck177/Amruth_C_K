import test from 'node:test';
import assert from 'node:assert/strict';
import { SERVICES } from '../src/data/services.js';
import { getProjectBySlug } from '../src/data/projects.js';
import { isSafeUrl } from '../src/utils/url.js';

test('SERVICES contains all six approved freelancing services in order', () => {
  assert.equal(SERVICES.length, 6);
  assert.deepEqual(
    SERVICES.map((s) => s.title),
    [
      'Website Development',
      'Landing Page Development',
      'Portfolio Website Development',
      'Responsive Web Design',
      'Website UI Redesign',
      'Frontend Bug Fixing',
    ]
  );
});

test('every service has deliverables, safe #contact enquiry link, and valid project references', () => {
  const ids = new Set();
  for (const service of SERVICES) {
    assert.ok(!ids.has(service.id), `Duplicate service id: ${service.id}`);
    ids.add(service.id);
    assert.ok(service.description.length > 0);
    assert.ok(service.deliverables.length >= 3);
    assert.equal(service.enquiryHref, '#contact');
    assert.equal(isSafeUrl(service.enquiryHref), true);
    for (const example of service.relatedProjects) {
      assert.ok(getProjectBySlug(example.slug), `Invalid project slug ${example.slug}`);
    }
  }
});
