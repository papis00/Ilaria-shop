import { test } from 'node:test';
import assert from 'node:assert/strict';
import { discountPercent, formatPrice, normalize } from '../src/utils/format.js';

test('formatPrice sépare les milliers', () => {
  assert.equal(formatPrice(12500), '12 500 FCFA');
  assert.equal(formatPrice(329000), '329 000 FCFA');
  assert.equal(formatPrice(0), '0 FCFA');
});

test('discountPercent', () => {
  assert.equal(discountPercent(36000, 29500), 18);
  assert.equal(discountPercent(undefined, 100), 0);
  assert.equal(discountPercent(100, 120), 0);
});

test('normalize ignore accents et majuscules', () => {
  assert.equal(normalize('  Éléphant Vert '), 'elephant vert');
});
