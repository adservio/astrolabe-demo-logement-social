const test = require('node:test');
const assert = require('node:assert');
const { verifierCompletude } = require('../src/instruction/completude');

test('une demande sans pièce est incomplète', () => {
  const r = verifierCompletude({ pieces: [] });
  assert.strictEqual(r.complete, false);
  assert.strictEqual(r.manquantes.length, 3);
});
