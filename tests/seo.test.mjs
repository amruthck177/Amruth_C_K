import test from 'node:test';
import assert from 'node:assert/strict';
import { generateSitemapXml, getRouteMeta, getSitemapPaths, validateSiteUrl } from '../src/utils/seo.js';
import { getProjectBySlug, PROJECTS } from '../src/data/projects.js';

test('validateSiteUrl accepts clean https origins and rejects invalid or placeholder inputs', () => {
  assert.equal(validateSiteUrl('https://amruth-portfolio.pages.dev'), 'https://amruth-portfolio.pages.dev');
  assert.equal(validateSiteUrl('https://amruth-portfolio.pages.dev/'), 'https://amruth-portfolio.pages.dev');
  assert.equal(validateSiteUrl(''), null);
  assert.equal(validateSiteUrl('   '), null);
  assert.equal(validateSiteUrl(undefined), null);
  assert.equal(validateSiteUrl('http://amruth-portfolio.pages.dev'), null);
  assert.equal(validateSiteUrl('https://amruth-portfolio.pages.dev/subpath'), null);
  assert.equal(validateSiteUrl('https://amruth-portfolio.pages.dev?a=1'), null);
  assert.equal(validateSiteUrl('https://user@amruth-portfolio.pages.dev'), null);
  assert.equal(validateSiteUrl('not-a-url'), null);
});

test('generateSitemapXml omits output without a valid siteUrl and generates full URLs when configured', () => {
  const paths = getSitemapPaths(PROJECTS);
  assert.ok(paths.includes('/'));
  assert.ok(paths.includes('/projects'));
  assert.ok(paths.includes('/resume'));
  assert.ok(paths.includes('/projects/agentguard-2-0'));

  assert.equal(generateSitemapXml('', paths), null);
  assert.equal(generateSitemapXml('http://insecure.example.com', paths), null);

  const xml = generateSitemapXml('https://amruth-portfolio.pages.dev/', paths);
  assert.ok(xml.includes('<loc>https://amruth-portfolio.pages.dev/</loc>'));
  assert.ok(xml.includes('<loc>https://amruth-portfolio.pages.dev/projects/agentguard-2-0</loc>'));
  assert.ok(!xml.includes('<loc>/'));
});

test('getRouteMeta returns route-specific metadata and marks invalid slugs and 404 routes noindex', () => {
  const home = getRouteMeta('/', getProjectBySlug, 'https://amruth-portfolio.pages.dev');
  assert.equal(home.robots, 'index, follow');
  assert.equal(home.canonical, 'https://amruth-portfolio.pages.dev/');

  const homeNoUrl = getRouteMeta('/', getProjectBySlug, '');
  assert.equal(homeNoUrl.canonical, null);

  const caseStudy = getRouteMeta('/projects/agentguard-2-0', getProjectBySlug, 'https://amruth-portfolio.pages.dev');
  assert.equal(caseStudy.robots, 'index, follow');
  assert.equal(caseStudy.canonical, 'https://amruth-portfolio.pages.dev/projects/agentguard-2-0');
  assert.ok(caseStudy.title.includes('AgentGuard 2.0'));

  const invalidSlug = getRouteMeta('/projects/does-not-exist', getProjectBySlug, 'https://amruth-portfolio.pages.dev');
  assert.equal(invalidSlug.robots, 'noindex, nofollow');
  assert.equal(invalidSlug.canonical, null);

  const notFound = getRouteMeta('/unknown-route', getProjectBySlug, 'https://amruth-portfolio.pages.dev');
  assert.equal(notFound.robots, 'noindex, nofollow');
  assert.equal(notFound.canonical, null);
});
