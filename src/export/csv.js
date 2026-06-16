// Export CSV des demandes — AUCUNE exigence ne le demande. Développé à la
// demande orale d'un agent, jamais tracé dans la spécification.
'use strict';

function exporterCsv(demandes) {
  const entete = 'numero;statut;date_depot;score_priorite';
  const lignes = demandes.map(
    (d) => `${d.numero};${d.statut};${d.dateDepot};${d.scorePriorite ?? ''}`,
  );
  return [entete, ...lignes].join('\n');
}

module.exports = { exporterCsv };
