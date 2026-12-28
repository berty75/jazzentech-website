// PATH: src/app/concerts-gratuits/page.tsx
import { Metadata } from 'next'
import { Calendar, MapPin, Music } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Concerts gratuits à Céret',
  description:
    'Jazz en Tech offre des concerts gratuits à Céret les 3, 4, 5, 6 et 7 août 2027. Rendez-vous prochainement pour les lieux.',
}

const JOURS = ['Mardi 3 août', 'Mercredi 4 août', 'Jeudi 5 août', 'Vendredi 6 août', 'Samedi 7 août']

export default function ConcertsGratuits() {
  return (
    <div className="min-h-screen">
      <section className="text-white pt-36 pb-8 sm:pt-40 sm:pb-12 md:pt-44 md:pb-16">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4" style={{ backgroundColor: 'rgba(212, 175, 55, 0.15)', border: '1px solid #d4af37' }}>
            <Music className="w-4 h-4" style={{ color: '#d4af37' }} aria-hidden="true" />
            <span className="text-sm font-semibold text-white">Accès libre • Du 3 au 7 août 2027</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-white">
            Concerts gratuits à Céret
          </h1>
          <p className="text-base sm:text-lg max-w-3xl mx-auto" style={{ color: '#f7f3e9' }}>
            Le jazz est présent tous les jours à Céret, pendant toute la durée du festival.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 pb-16 md:pb-24">
        <div
          className="rounded-2xl p-6 md:p-8 text-center max-w-4xl mx-auto"
          style={{ border: '1px solid rgba(212, 175, 55, 0.3)', backgroundColor: 'rgba(114, 47, 55, 0.4)' }}
        >
          <ul className="flex flex-wrap justify-center gap-3 mb-6">
            {JOURS.map((jour) => (
              <li
                key={jour}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm md:text-base font-semibold"
                style={{ backgroundColor: 'rgba(26, 26, 26, 0.5)', color: '#f7f3e9', border: '1px solid rgba(212, 175, 55, 0.3)' }}
              >
                <Calendar className="w-4 h-4" style={{ color: '#d4af37' }} aria-hidden="true" />
                {jour}
              </li>
            ))}
          </ul>
          <p className="flex items-center justify-center gap-2 text-lg md:text-xl font-bold" style={{ color: '#d4af37' }}>
            <MapPin className="w-5 h-5 shrink-0" aria-hidden="true" />
            Rendez-vous prochainement pour les lieux
          </p>
        </div>
      </section>
    </div>
  )
}
