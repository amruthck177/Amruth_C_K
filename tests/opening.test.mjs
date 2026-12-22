import test from 'node:test';
import assert from 'node:assert/strict';
import {
  OPENING_DURATION_MS,
  OPENING_SESSION_KEY,
  markOpeningSeen,
  shouldShowOpening,
} from '../src/utils/opening.js';

test('OPENING_DURATION_MS is approximately 2.2 seconds', () => {
  assert.equal(OPENING_DURATION_MS, 2200);
});

test('shouldShowOpening returns false immediately when prefers-reduced-motion is true', () => {
  const storage = { getItem: () => null };
  assert.equal(shouldShowOpening({ storage, prefersReducedMotion: true }), false);
});

test('shouldShowOpening returns true on first visit and false on repeat visit in session', () => {
  const store = new Map();
  const storage = {
    getItem: (k) => store.get(k) ?? null,
    setItem: (k, v) => store.set(k, v),
  };

  assert.equal(shouldShowOpening({ storage, prefersReducedMotion: false }), true);
  assert.equal(markOpeningSeen(storage), true);
  assert.equal(store.get(OPENING_SESSION_KEY), '1');
  assert.equal(shouldShowOpening({ storage, prefersReducedMotion: false }), false);
});

test('shouldShowOpening and markOpeningSeen handle unavailable or throwing sessionStorage safely', () => {
  assert.equal(shouldShowOpening({ storage: null, prefersReducedMotion: false }), true);
  assert.equal(markOpeningSeen(null), false);

  const throwingStorage = {
    getItem() {
      throw new Error('SecurityError');
    },
    setItem() {
      throw new Error('QuotaExceededError');
    },
  };

  assert.equal(shouldShowOpening({ storage: throwingStorage, prefersReducedMotion: false }), true);
  assert.equal(markOpeningSeen(throwingStorage), false);
});
