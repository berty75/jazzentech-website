// PATH: src/app/programmation/page.tsx
import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Music } from 'lucide-react'
import DatesFestival from '@/components/DatesFestival'

export const metadata: Metadata = {
  title: 'Programme',
  description:
    'Jazz en Tech 2027, 12ème édition : Saint-Génis-des-Fontaines les 24, 25 et 26 juillet, Céret les 3, 4, 5, 6 et 7 août. Bientôt le programme définitif.',
}

export default function Programmation() {
  return (
    <div className="min-h-screen">
      <section className="text-white pt-36 pb-8 sm:pt-40 sm:pb-12 md:pt-44 md:pb-16">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4" style={{ backgroundColor: 'rgba(212, 175, 55, 0.15)', border: '1px solid #d4af37' }}>
            <Music className="w-4 h-4" style={{ color: '#d4af37' }} aria-hidden="true" />
            <span className="text-sm font-semibold text-white">12ème ÉDITION</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-white">
            Programme 2027
          </h1>
          <p className="text-base sm:text-lg max-w-3xl mx-auto" style={{ color: '#f7f3e9' }}>
            Bientôt le programme définitif
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 pb-16 md:pb-24">
        <div className="space-y-10">
          <DatesFestival />

          <section
            className="rounded-2xl p-6 md:p-8 text-center max-w-4xl mx-auto"
            style={{ border: '1px solid rgba(212, 175, 55, 0.3)', backgroundColor: 'rgba(114, 47, 55, 0.4)' }}
          >
            <h2 className="text-xl md:text-2xl font-bold text-white mb-2">
              Et aussi : des concerts gratuits dans les rues de Céret
            </h2>
            <p className="text-sm md:text-base mb-5 max-w-2xl mx-auto" style={{ color: '#f7f3e9', opacity: 0.9 }}>
              Tous les jours, les 3, 4, 5, 6 et 7 août 2027. Rendez-vous prochainement pour les lieux.
            </p>
            <Link
              href="/concerts-gratuits"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold shadow-xl transition-all hover:scale-105"
              style={{ backgroundColor: '#d4af37', color: '#1a1a1a' }}
            >
              Voir les concerts gratuits
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </Link>
          </section>
        </div>
      </div>
    </div>
  )
}
