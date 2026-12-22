import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

function parseHex(hex) {
  const clean = hex.trim().replace('#', '');
  const value =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  return [
    parseInt(value.slice(0, 2), 16),
    parseInt(value.slice(2, 4), 16),
    parseInt(value.slice(4, 6), 16),
  ];
}

function relativeLuminance(hex) {
  const [r, g, b] = parseHex(hex).map((channel) => {
    const s = channel / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(hexA, hexB) {
  const l1 = relativeLuminance(hexA);
  const l2 = relativeLuminance(hexB);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

function extractTokens(block) {
  const map = {};
  const regex = /(--[a-z0-9-]+)\s*:\s*(#[0-9a-fA-F]{3,6})\s*;/g;
  let match;
  while ((match = regex.exec(block)) !== null) {
    map[match[1]] = match[2];
  }
  return map;
}

const tokensCss = fs.readFileSync(
  path.resolve(import.meta.dirname, '../src/styles/tokens.css'),
  'utf8'
);

const darkBlock = tokensCss.match(/\[data-theme='dark'\]\s*\{([\s\S]*?)\}/)?.[1] ?? '';
const lightBlock = tokensCss.match(/\[data-theme='light'\]\s*\{([\s\S]*?)\}/)?.[1] ?? '';
const dark = extractTokens(darkBlock);
const light = extractTokens(lightBlock);

const TEXT_PAIRS = [
  ['--text', '--bg', 4.5],
  ['--text', '--surface', 4.5],
  ['--text', '--surface-elevated', 4.5],
  ['--muted', '--bg', 4.5],
  ['--muted', '--surface', 4.5],
  ['--muted', '--surface-elevated', 4.5],
  ['--on-accent', '--accent', 4.5],
  ['--on-accent', '--accent-hover', 4.5],
  ['--link', '--bg', 4.5],
  ['--link', '--surface', 4.5],
  ['--success-text', '--surface', 4.5],
  ['--warning-text', '--surface', 4.5],
  ['--error-text', '--surface', 4.5],
  ['--info-text', '--surface', 4.5],
];

const NON_TEXT_PAIRS = [
  ['--focus', '--bg', 3.0],
  ['--focus', '--surface', 3.0],
  ['--border-strong', '--bg', 3.0],
  ['--border-strong', '--surface', 3.0],
];

for (const [themeName, tokens] of [
  ['dark', dark],
  ['light', light],
]) {
  test(`${themeName} theme meets WCAG 2.2 AA text contrast ratios`, () => {
    for (const [fg, bg, min] of TEXT_PAIRS) {
      assert.ok(tokens[fg], `Missing ${fg} in ${themeName}`);
      assert.ok(tokens[bg], `Missing ${bg} in ${themeName}`);
      const ratio = contrastRatio(tokens[fg], tokens[bg]);
      assert.ok(
        ratio >= min,
        `${themeName} ${fg} (${tokens[fg]}) on ${bg} (${tokens[bg]}) is ${ratio.toFixed(2)}:1 (< ${min}:1)`
      );
    }
  });

  test(`${themeName} theme meets WCAG 2.2 AA non-text contrast ratios`, () => {
    for (const [fg, bg, min] of NON_TEXT_PAIRS) {
      assert.ok(tokens[fg], `Missing ${fg} in ${themeName}`);
      assert.ok(tokens[bg], `Missing ${bg} in ${themeName}`);
      const ratio = contrastRatio(tokens[fg], tokens[bg]);
      assert.ok(
        ratio >= min,
        `${themeName} ${fg} (${tokens[fg]}) on ${bg} (${tokens[bg]}) is ${ratio.toFixed(2)}:1 (< ${min}:1)`
      );
    }
  });
}
