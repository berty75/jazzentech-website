// PATH: src/components/DatesFestival.tsx
import { Calendar, MapPin } from 'lucide-react'
import { EDITION } from '@/lib/edition'

// Les deux lieux du festival et leurs dates (accueil, programme, billetterie).
export default function DatesFestival() {
  return (
    <div className="grid md:grid-cols-2 gap-5 max-w-4xl mx-auto">
      {EDITION.lieux.map((l) => (
        <div
          key={l.ville}
          className="rounded-2xl p-6 md:p-8 text-center"
          style={{ backgroundColor: 'rgba(26, 26, 26, 0.5)', border: '1px solid rgba(212, 175, 55, 0.35)' }}
        >
          <h3 className="text-xl md:text-2xl font-bold text-white mb-3">{l.ville}</h3>
          <p className="flex items-center justify-center gap-2 text-base md:text-lg font-semibold mb-2" style={{ color: '#d4af37' }}>
            <Calendar className="w-5 h-5 shrink-0" aria-hidden="true" />
            {l.dates}
          </p>
          <p className="flex items-center justify-center gap-2 text-sm md:text-base" style={{ color: '#f7f3e9' }}>
            <MapPin className="w-4 h-4 shrink-0" style={{ color: '#d4af37' }} aria-hidden="true" />
            {l.lieu}
          </p>
        </div>
      ))}
    </div>
  )
}
