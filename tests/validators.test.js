import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isEmail, isPhone, validateCheckout, validateRegister } from '../src/utils/validators.js';

test('emails', () => {
  assert.equal(isEmail('awa@example.com'), true);
  assert.equal(isEmail('awa@example'), false);
  assert.equal(isEmail('awa example@x.com'), false);
});

test('téléphones sénégalais, avec ou sans espaces et indicatif', () => {
  assert.equal(isPhone('77 123 45 67'), true);
  assert.equal(isPhone('+221771234567'), true);
  assert.equal(isPhone('761234567'), true);
  assert.equal(isPhone('331234567'), false);
  assert.equal(isPhone('7712345'), false);
});

test('inscription : règles du mot de passe et de la confirmation', () => {
  const base = { name: 'Awa', email: 'awa@example.com', password: 'motdepasse1', confirm: 'motdepasse1' };
  assert.deepEqual(validateRegister(base), {});
  assert.ok(validateRegister({ ...base, password: 'court1', confirm: 'court1' }).password);
  assert.ok(validateRegister({ ...base, password: 'sansChiffres', confirm: 'sansChiffres' }).password);
  assert.ok(validateRegister({ ...base, confirm: 'autre' }).confirm);
});

test('commande : tous les champs obligatoires', () => {
  const ok = { fullName: 'Awa Diop', email: 'awa@example.com', phone: '77 123 45 67', address: 'Sicap Liberté 6, villa 12', city: 'Dakar' };
  assert.deepEqual(validateCheckout(ok), {});
  const errors = validateCheckout({ fullName: '', email: '', phone: '', address: '', city: '' });
  assert.deepEqual(Object.keys(errors).sort(), ['address', 'city', 'email', 'fullName', 'phone']);
});
