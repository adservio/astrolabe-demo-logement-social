// EXG-001 — création de compte et dépôt d'une demande en ligne.
'use strict';

function deposerDemande({ compte, pieces = [] }) {
  if (!compte || !compte.email) throw new Error('Compte requis.');
  return { id: `dem-${compte.email}`, compte, pieces, statut: 'deposee' };
}

module.exports = { deposerDemande };
