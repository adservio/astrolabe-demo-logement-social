# Spécification — Dématérialisation des demandes de logement social

Projet **LOGEMENT-SOC**. Ce document reprend les besoins exprimés lors des
ateliers des 12 mars et 4 avril 2026. Il sera complété en cours de projet.

## Exigences

| Identifiant | Libellé |
|---|---|
| EXG-001 | Le demandeur crée un compte et dépose sa demande de logement en ligne |
| EXG-002 | Le demandeur joint les pièces habituelles à sa demande |
| EXG-003 | La demande est instruite par le service logement dans un délai de 15 jours ouvrés |
| EXG-004 | Le système attribue automatiquement un numéro unique départemental |
| EXG-005 | Le demandeur est informé de l'avancement de sa demande |
| EXG-006 | L'agent consulte les demandes en cours et les trie selon différents critères |
| EXG-007 | Le portail doit être performant et disponible |
| EXG-007 | Les dossiers prioritaires sont traités avant les autres |
| EXG-008 | L'ergonomie du portail doit être intuitive pour tous les publics |
| EXG-009 | Un demandeur éligible bénéficie d'un accompagnement renforcé le cas échéant |
| EXG-010 | Le système échange avec le SNE (Système National d'Enregistrement) |
| EXG-011 | Les demandes non renouvelées sont radiées automatiquement |
| EXG-012 | Les pièces justificatives sont conservées 10 ans |
| EXG-013 | Un tableau de bord restitue l'activité du service |
| EXG-014 | La disponibilité d'un logement est vérifiée en temps réel auprès du bailleur |
| EXG-015 | Les traitements de masse s'exécutent rapidement, si nécessaire la nuit |

## Instruction

L'instruction se déroule selon le processus habituel du service. Le
gestionnaire vérifie la complétude du dossier, puis le transmet à la commission
d'attribution. Voir annexe 2 pour le détail du circuit.

Le demandeur reçoit la notification de la décision dans un délai de 30 jours
calendaires à compter du dépôt.

## Interfaces

Le portail s'interface avec le SNE. Les échanges avec le SNE ont lieu par
fichier, en traitement nocturne. Le référentiel des logements disponibles est
alimenté par les bailleurs selon la même chaîne nocturne.

## Protection des données

Conformément au RGPD, les données des demandes sont purgées 3 ans après la
clôture du dossier. Le demandeur peut exercer son droit d'accès et de
rectification.

## Points ouverts

- Le mode d'authentification n'est pas arrêté (France Connect ou compte local).
- Le circuit de validation au-delà de la commission reste à préciser.
- La reprise de l'historique des demandes papier n'est pas chiffrée.
- La liste des exigences ci-dessus sera complétée en cours de projet.
