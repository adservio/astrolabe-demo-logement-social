// Vérification de complétude — la liste des pièces attendues n'est PAS
// spécifiée (EXG-002 dit « les pièces habituelles »). La liste ci-dessous a été
// arrêtée par l'équipe de développement, sans validation métier.
'use strict';

const PIECES_ATTENDUES = ['identite', 'ressources', 'avis-imposition'];

function verifierCompletude(demande) {
  const fournies = new Set(demande.pieces.map((p) => p.type));
  const manquantes = PIECES_ATTENDUES.filter((p) => !fournies.has(p));
  return { complete: manquantes.length === 0, manquantes };
}

module.exports = { verifierCompletude, PIECES_ATTENDUES };
