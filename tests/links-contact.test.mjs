import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  CONTACT_EMAIL,
  CONTACT_LINKS,
  RESUME_CONFIG,
  getVerifiedLinks,
} from '../src/data/links.js';
import { isSafeUrl } from '../src/utils/url.js';

test('RESUME_CONFIG enables approved resume PDF and points to an existing public asset', () => {
  assert.equal(RESUME_CONFIG.available, true);
  assert.equal(RESUME_CONFIG.pdfUrl, '/assets/resume/amruth-ck-resume.pdf');
  assert.equal(isSafeUrl(RESUME_CONFIG.pdfUrl), true);

  const assetPath = path.resolve(
    import.meta.dirname,
    '../public/assets/resume/amruth-ck-resume.pdf'
  );
  assert.equal(fs.existsSync(assetPath), true);
  assert.ok(fs.statSync(assetPath).size > 0);
});

test('CONTACT_EMAIL and CONTACT_LINKS include verified email, LinkedIn, and GitHub only', () => {
  assert.equal(CONTACT_EMAIL.verified, true);
  assert.equal(CONTACT_EMAIL.address, 'amruthck123@gmail.com');
  assert.equal(isSafeUrl(CONTACT_EMAIL.url), true);

  const verified = getVerifiedLinks(CONTACT_LINKS);
  assert.deepEqual(
    verified.map((v) => v.id),
    ['linkedin', 'github']
  );
  assert.equal(verified[0].url, 'https://www.linkedin.com/in/amruthck22/');
  assert.equal(verified[1].url, 'https://github.com/amruthck177');
});

test('getVerifiedLinks filters out unverified or unsafe links', () => {
  const sample = [
    { id: 'ok', verified: true, url: 'https://example.com' },
    { id: 'unverified', verified: false, url: 'https://example.com' },
    { id: 'unsafe', verified: true, url: 'javascript:alert(1)' },
  ];
  const result = getVerifiedLinks(sample);
  assert.equal(result.length, 1);
  assert.equal(result[0].id, 'ok');
});
