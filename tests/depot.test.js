const test = require('node:test');
const assert = require('node:assert');
const { deposerDemande } = require('../src/demande/depot');

test('EXG-001 — une demande est déposée', () => {
  const d = deposerDemande({ compte: { email: 'usager@example.org' } });
  assert.strictEqual(d.statut, 'deposee');
});
