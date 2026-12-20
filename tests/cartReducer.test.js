import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cartReducer, computeSummary, initialCart } from '../src/utils/cartReducer.js';

const tshirt = { id: 1, name: 'T-shirt', price: 12500, stock: 5, emoji: '👕', hue: 10, category: 'mode' };
const casque = { id: 5, name: 'Casque', price: 45900, stock: 2, emoji: '🎧', hue: 250, category: 'tech' };

test('ajouter un produit crée une ligne de quantité 1', () => {
  const s = cartReducer(initialCart, { type: 'add', product: tshirt });
  assert.equal(s.items.length, 1);
  assert.equal(s.items[0].qty, 1);
});

test('ajouter deux fois le même produit additionne la quantité (sans doublon)', () => {
  let s = cartReducer(initialCart, { type: 'add', product: tshirt });
  s = cartReducer(s, { type: 'add', product: tshirt, qty: 2 });
  assert.equal(s.items.length, 1);
  assert.equal(s.items[0].qty, 3);
});

test('la quantité est plafonnée au stock et ne descend jamais sous 1', () => {
  let s = cartReducer(initialCart, { type: 'add', product: casque, qty: 10 });
  assert.equal(s.items[0].qty, 2);
  s = cartReducer(s, { type: 'setQty', id: 5, qty: 0 });
  assert.equal(s.items[0].qty, 1);
});

test('le reducer ne modifie pas l’état d’origine', () => {
  const avant = cartReducer(initialCart, { type: 'add', product: tshirt });
  const copie = JSON.stringify(avant);
  cartReducer(avant, { type: 'add', product: tshirt });
  assert.equal(JSON.stringify(avant), copie);
});

test('remove supprime la ligne, clear vide tout', () => {
  let s = cartReducer(initialCart, { type: 'add', product: tshirt });
  s = cartReducer(s, { type: 'add', product: casque });
  s = cartReducer(s, { type: 'remove', id: 1 });
  assert.deepEqual(s.items.map((l) => l.id), [5]);
  assert.deepEqual(cartReducer(s, { type: 'clear' }), initialCart);
});

test('totaux : sous-total, livraison payante sous 50 000 FCFA', () => {
  const s = cartReducer(initialCart, { type: 'add', product: tshirt });
  const r = computeSummary(s.items, s.coupon);
  assert.equal(r.subtotal, 12500);
  assert.equal(r.shipping, 2000);
  assert.equal(r.total, 14500);
  assert.equal(r.missingForFreeShipping, 37500);
});

test('livraison offerte à partir de 50 000 FCFA', () => {
  const s = cartReducer(initialCart, { type: 'add', product: tshirt, qty: 4 }); // 50 000
  const r = computeSummary(s.items, s.coupon);
  assert.equal(r.shipping, 0);
  assert.equal(r.freeShipping, true);
  assert.equal(r.total, 50000);
});

test('code ILARIA10 : 10 % de réduction ; LIVRAISON : frais offerts', () => {
  let s = cartReducer(initialCart, { type: 'add', product: tshirt });
  const avecRemise = computeSummary(s.items, 'ILARIA10');
  assert.equal(avecRemise.discount, 1250);
  assert.equal(avecRemise.total, 11250 + 2000);
  const livraison = computeSummary(s.items, 'LIVRAISON');
  assert.equal(livraison.shipping, 0);
  assert.equal(livraison.total, 12500);
});

test('panier vide : aucun frais', () => {
  const r = computeSummary([], null);
  assert.equal(r.total, 0);
  assert.equal(r.shipping, 0);
});

test('action inconnue : l’état est renvoyé tel quel', () => {
  assert.equal(cartReducer(initialCart, { type: '???' }), initialCart);
});
