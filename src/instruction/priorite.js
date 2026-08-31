// Score de priorité — AUCUNE exigence ne le décrit. La spécification parle de
// « dossiers prioritaires » (EXG-007, second) sans définir ni le critère ni le
// barème. Le barème ci-dessous a été inventé par l'équipe.
'use strict';

function scorePriorite(demande) {
  let score = 0;
  if (demande.hebergementUrgence) score += 50;
  if (demande.handicap) score += 30;
  if (demande.enfants > 2) score += 20;
  if (demande.ancienneteMois > 24) score += 25;
  return score;
}

module.exports = { scorePriorite };
