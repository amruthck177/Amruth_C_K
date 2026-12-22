import test from 'node:test';
import assert from 'node:assert/strict';
import { JOURNEY_MILESTONES } from '../src/data/journey.js';
import {
  CREDENTIAL_CATEGORIES,
  CREDENTIALS,
  filterCredentials,
  validateCredential,
} from '../src/data/credentials.js';

test('JOURNEY_MILESTONES contains the three chronological academic entries without logos', () => {
  assert.equal(JOURNEY_MILESTONES.length, 3);
  assert.deepEqual(
    JOURNEY_MILESTONES.map((m) => m.stage),
    ['SSLC', 'Pre-University (PUC)', 'Engineering']
  );
  assert.equal(JOURNEY_MILESTONES[0].institution, 'St Joseph High Primary School');
  assert.equal(JOURNEY_MILESTONES[1].institution, 'Amrutha Institute of Technology');
  assert.equal(JOURNEY_MILESTONES[2].institution, 'Yenepoya Institute of Technology');
  for (const milestone of JOURNEY_MILESTONES) {
    assert.equal(milestone.logoUrl, null);
  }
});

test('CREDENTIAL_CATEGORIES includes all five required filter tabs and CREDENTIALS starts honestly empty', () => {
  assert.deepEqual(
    CREDENTIAL_CATEGORIES.map((c) => c.label),
    ['All', 'Certificates', 'Workshops', 'Achievements', 'Hackathons']
  );
  assert.equal(CREDENTIALS.length, 0);
  assert.deepEqual(filterCredentials(CREDENTIALS, 'certificates'), []);
});

test('validateCredential enforces privacy redaction and safe URLs', () => {
  const unredacted = {
    id: 'c1',
    title: 'Sample Cert',
    category: 'certificates',
    issuer: 'Issuer',
    issueDate: '2026-01',
    privacyRedacted: false,
  };
  assert.equal(validateCredential(unredacted).valid, false);

  const unsafeUrl = {
    ...unredacted,
    privacyRedacted: true,
    verificationUrl: 'javascript:alert(1)',
  };
  assert.equal(validateCredential(unsafeUrl).valid, false);

  const valid = {
    ...unredacted,
    privacyRedacted: true,
    verificationUrl: 'https://example.com/verify/123',
  };
  assert.equal(validateCredential(valid).valid, true);
});
