// PATH: src/app/artistes/page.tsx
import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Music } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Artistes',
  description: 'Les artistes de la 12ème édition du festival Jazz en Tech seront bientôt dévoilés.',
}

export default function ArtistesIndex() {
  return (
    <div className="min-h-screen">
      <section className="text-white pt-36 pb-8 sm:pt-40 sm:pb-12 md:pt-44 md:pb-16">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4" style={{ backgroundColor: 'rgba(212, 175, 55, 0.15)', border: '1px solid #d4af37' }}>
            <Music className="w-4 h-4" style={{ color: '#d4af37' }} aria-hidden="true" />
            <span className="text-sm font-semibold text-white">12ème ÉDITION</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-white">
            Nos artistes 2027
          </h1>
          <p className="text-base sm:text-lg max-w-3xl mx-auto" style={{ color: '#f7f3e9' }}>
            Les artistes de cette 12ème édition seront bientôt dévoilés.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 pb-16 md:pb-24 text-center">
        <Link
          href="/programmation"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold shadow-xl transition-all hover:scale-105"
          style={{ backgroundColor: '#d4af37', color: '#1a1a1a' }}
        >
          Voir les dates du festival
          <ArrowRight className="w-5 h-5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  )
}
