// EXG-004 — numéro unique départemental.
'use strict';

function attribuerNumero(departement, sequence) {
  return `${String(departement).padStart(3, '0')}-${String(sequence).padStart(7, '0')}`;
}

module.exports = { attribuerNumero };
