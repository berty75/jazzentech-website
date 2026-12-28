// PATH: src/components/BenevoleForm.tsx
'use client'

import { useState } from 'react'
import Link from 'next/link'

const LIEUX = ['Saint-Génis, du 24 au 26 juillet', 'Céret, du 3 au 7 août']

const CHAMPS = [
  { name: 'firstName', label: 'Prénom', type: 'text', autoComplete: 'given-name' },
  { name: 'lastName', label: 'Nom', type: 'text', autoComplete: 'family-name' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'phone', label: 'Téléphone', type: 'tel', autoComplete: 'tel' },
]

const CHAMP =
  'w-full px-3.5 py-3 rounded-lg text-base bg-white text-stone-900 border border-stone-500 focus:border-[#722f37] focus:ring-0'

// Envoie l'inscription par le même chemin que la page Contact (/api/contact),
// avec le sujet « Devenir bénévole ».
export default function BenevoleForm() {
  const [lieux, setLieux] = useState<string[]>([])
  const [etat, setEtat] = useState<'saisie' | 'envoi' | 'envoye' | 'erreur'>('saisie')

  const basculer = (lieu: string) =>
    setLieux((prev) => (prev.includes(lieu) ? prev.filter((l) => l !== lieu) : [...prev, lieu]))

  const envoyer = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const champs = new FormData(e.currentTarget)
    const lire = (nom: string) => String(champs.get(nom) ?? '').trim()
    const mot = lire('message')
    setEtat('envoi')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: lire('firstName'),
          lastName: lire('lastName'),
          email: lire('email'),
          phone: lire('phone'),
          subject: 'benevole',
          message: `Peut venir à : ${lieux.length > 0 ? lieux.join(' / ') : 'non précisé'}${mot ? `\n\n${mot}` : ''}`,
        }),
      })
      if (!res.ok) throw new Error('envoi refusé')
      setEtat('envoye')
    } catch {
      setEtat('erreur')
    }
  }

  if (etat === 'envoye') {
    return (
      <div role="status" className="h-full flex flex-col justify-center">
        <p className="text-2xl font-bold mb-2" style={{ color: '#722f37' }}>Merci !</p>
        <p className="text-base md:text-lg leading-relaxed">
          Votre proposition est bien envoyée. Nous vous recontactons.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={envoyer} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        {CHAMPS.map((c) => (
          <label key={c.name} className="block text-sm font-semibold">
            <span className="block mb-1.5">{c.label}</span>
            <input
              type={c.type}
              name={c.name}
              autoComplete={c.autoComplete}
              required
              pattern={c.type === 'email' ? undefined : '.*\\S.*'}
              maxLength={120}
              className={`${CHAMP} font-normal`}
            />
          </label>
        ))}
      </div>

      <fieldset>
        <legend className="text-sm font-semibold mb-1">Je peux venir à</legend>
        {LIEUX.map((lieu) => (
          <label key={lieu} className="flex items-center gap-3 py-2.5 text-base cursor-pointer">
            <input
              type="checkbox"
              checked={lieux.includes(lieu)}
              onChange={() => basculer(lieu)}
              className="w-5 h-5 shrink-0"
              style={{ accentColor: '#722f37' }}
            />
            {lieu}
          </label>
        ))}
      </fieldset>

      <label className="block text-sm font-semibold">
        <span className="block mb-1.5">Un mot pour nous (facultatif)</span>
        <textarea name="message" rows={3} maxLength={1400} className={`${CHAMP} font-normal resize-y`} />
      </label>

      <label className="flex items-start gap-3 text-sm leading-relaxed cursor-pointer">
        <input type="checkbox" required className="mt-0.5 w-5 h-5 shrink-0" style={{ accentColor: '#722f37' }} />
        <span>
          J&apos;accepte que mes données soient utilisées pour traiter ma demande. Voir la{' '}
          <Link href="/politique-confidentialite" className="font-semibold underline" style={{ color: '#722f37' }}>
            politique de confidentialité
          </Link>
          .
        </span>
      </label>

      {etat === 'erreur' && (
        <p role="alert" className="text-base font-semibold text-red-700">
          L&apos;envoi n&apos;a pas marché. Réessayez, ou écrivez-nous à contactjazzentech@gmail.com.
        </p>
      )}

      <button
        type="submit"
        disabled={etat === 'envoi'}
        className="px-7 py-4 rounded-xl font-bold text-base md:text-lg text-white transition-opacity hover:opacity-90 disabled:opacity-60"
        style={{ backgroundColor: '#722f37' }}
      >
        {etat === 'envoi' ? 'Envoi en cours…' : 'Envoyer ma proposition'}
      </button>
    </form>
  )
}
