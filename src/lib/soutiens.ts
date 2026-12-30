// PATH: src/lib/soutiens.ts
// Personnes à remercier sur le site sans don en ligne à leur nom (chèque, espèces, demande
// de l'association…). La liste publique vient sinon des dons payés par Stripe.
// Ces noms ne comptent ni dans les montants, ni dans les reçus fiscaux.
const AJOUTS = ['Georges Colomer']

type Soutien = { name: string; palier: string }

const cle = (nom: string) =>
  nom.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().split(/\s+/).sort().join(' ')

export function avecAjouts(donateurs: Soutien[]): Soutien[] {
  const connus = new Set(donateurs.map((d) => cle(d.name)))
  return [...donateurs, ...AJOUTS.filter((n) => !connus.has(cle(n))).map((name) => ({ name, palier: '' }))]
}
