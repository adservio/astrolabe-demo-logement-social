const test = require('node:test');
const assert = require('node:assert');
const { attribuerNumero } = require('../src/demande/numerotation');

test('EXG-004 — le numéro est formaté sur 3 + 7 caractères', () => {
  assert.strictEqual(attribuerNumero(59, 42), '059-0000042');
});
