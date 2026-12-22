import test from 'node:test';
import assert from 'node:assert/strict';
import { getSafeLinkProps, isExternalUrl, isSafeUrl } from '../src/utils/url.js';

test('isSafeUrl allows https, http, mailto, relative paths, and anchors', () => {
  assert.equal(isSafeUrl('https://github.com/amruthck177'), true);
  assert.equal(isSafeUrl('https://campusredressal.vercel.app/'), true);
  assert.equal(isSafeUrl('http://example.com'), true);
  assert.equal(isSafeUrl('mailto:owner@example.com'), true);
  assert.equal(isSafeUrl('mailto:owner@example.com?subject=Portfolio%20Enquiry'), true);
  assert.equal(isSafeUrl('#projects'), true);
  assert.equal(isSafeUrl('/projects/campusredressal'), true);
  assert.equal(isSafeUrl('  https://github.com/amruthck177  '), true);
});

test('isSafeUrl blocks executable, malformed, credentialed, and protocol-relative URLs', () => {
  // Executable / dangerous schemes
  assert.equal(isSafeUrl('javascript:alert(1)'), false);
  assert.equal(isSafeUrl('JAVASCRIPT:alert(1)'), false);
  assert.equal(isSafeUrl('data:text/html,<script>alert(1)</script>'), false);
  assert.equal(isSafeUrl('vbscript:msgbox(1)'), false);
  assert.equal(isSafeUrl('file:///etc/passwd'), false);
  assert.equal(isSafeUrl('ftp://example.com/file'), false);

  // Control character / whitespace obfuscation
  assert.equal(isSafeUrl('java\nscript:alert(1)'), false);
  assert.equal(isSafeUrl('java\tscript:alert(1)'), false);
  assert.equal(isSafeUrl('https://example.com/\r\nSet-Cookie:x=1'), false);
  assert.equal(isSafeUrl('mailto:owner@example.com\r\nBcc:evil@example.com'), false);

  // Protocol-relative & backslash normalization tricks
  assert.equal(isSafeUrl('//evil.example.com'), false);
  assert.equal(isSafeUrl('///evil.example.com'), false);
  assert.equal(isSafeUrl('/\\evil.example.com'), false);
  assert.equal(isSafeUrl('\\\\evil.example.com'), false);
  assert.equal(isSafeUrl('\\evil.example.com'), false);

  // Malformed URLs & embedded userinfo phishing
  assert.equal(isSafeUrl('http:evil.com'), false);
  assert.equal(isSafeUrl('https:evil.com'), false);
  assert.equal(isSafeUrl('https://'), false);
  assert.equal(isSafeUrl('https://github.com@evil.example.com'), false);
  assert.equal(isSafeUrl('https://user:pass@example.com'), false);
  assert.equal(isSafeUrl('mailto:'), false);
  assert.equal(isSafeUrl('mailto:not-an-email'), false);
  assert.equal(isSafeUrl('relative/without/leading/slash'), false);

  // Empty / non-string
  assert.equal(isSafeUrl(''), false);
  assert.equal(isSafeUrl('   '), false);
  assert.equal(isSafeUrl(null), false);
  assert.equal(isSafeUrl(undefined), false);
  assert.equal(isSafeUrl(42), false);
});

test('isSafeUrl safely rejects malformed percent-encoded mailto and malformed https separators', () => {
  assert.equal(isSafeUrl('mailto:%E0%A4%A@example.com'), false);
  assert.equal(isSafeUrl('mailto:user%ZZ@example.com'), false);
  assert.equal(isSafeUrl('https:///example.com'), false);
  assert.equal(isSafeUrl('http:///example.com/path'), false);
  assert.equal(isSafeUrl('https:\\\\example.com'), false);
  assert.equal(isSafeUrl('https://example.com\\path'), false);
});

test('isExternalUrl identifies validated http(s) URLs only', () => {
  assert.equal(isExternalUrl('https://campusredressal.vercel.app/'), true);
  assert.equal(isExternalUrl('http://example.com'), true);
  assert.equal(isExternalUrl('#contact'), false);
  assert.equal(isExternalUrl('/resume'), false);
  assert.equal(isExternalUrl('mailto:owner@example.com'), false);
  assert.equal(isExternalUrl('https://user@evil.example.com'), false);
});

test('getSafeLinkProps applies safe new-tab attributes for external URLs only', () => {
  assert.deepEqual(getSafeLinkProps('https://github.com/amruthck177'), {
    href: 'https://github.com/amruthck177',
    target: '_blank',
    rel: 'noopener noreferrer',
  });
  assert.deepEqual(getSafeLinkProps('https://github.com/amruthck177', { openInNewTab: false }), {
    href: 'https://github.com/amruthck177',
  });
  assert.deepEqual(getSafeLinkProps('/assets/resume/amruth-ck-resume.pdf', { openInNewTab: true }), {
    href: '/assets/resume/amruth-ck-resume.pdf',
    target: '_blank',
    rel: 'noopener noreferrer',
  });
  assert.deepEqual(getSafeLinkProps('mailto:owner@example.com'), {
    href: 'mailto:owner@example.com',
  });
  assert.deepEqual(getSafeLinkProps('#projects'), { href: '#projects' });
  assert.equal(getSafeLinkProps('javascript:void(0)'), null);
  assert.equal(getSafeLinkProps('//evil.example.com'), null);
});
