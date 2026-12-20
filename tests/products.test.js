import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sortProducts } from '../src/utils/products.js';

const liste = [
  { id: 1, price: 300, rating: 4.1, reviews: 10, oldPrice: 400 },
  { id: 2, price: 100, rating: 4.9, reviews: 50 },
  { id: 3, price: 200, rating: 4.9, reviews: 20, isNew: true },
];

test('tri par prix croissant et décroissant', () => {
  assert.deepEqual(sortProducts(liste, 'price-asc').map((p) => p.id), [2, 3, 1]);
  assert.deepEqual(sortProducts(liste, 'price-desc').map((p) => p.id), [1, 3, 2]);
});

test('tri par popularité (nombre d’avis) par défaut', () => {
  assert.deepEqual(sortProducts(liste, 'popular').map((p) => p.id), [2, 3, 1]);
});

test('meilleures notes : à égalité, le plus d’avis gagne', () => {
  assert.deepEqual(sortProducts(liste, 'rating').map((p) => p.id), [2, 3, 1]);
});

test('nouveautés en premier, promos par pourcentage', () => {
  assert.equal(sortProducts(liste, 'new')[0].id, 3);
  assert.equal(sortProducts(liste, 'discount')[0].id, 1);
});

test('le tableau d’origine n’est jamais modifié', () => {
  const avant = liste.map((p) => p.id);
  sortProducts(liste, 'price-asc');
  assert.deepEqual(liste.map((p) => p.id), avant);
});
