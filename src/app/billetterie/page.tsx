// PATH: src/app/billetterie/page.tsx
'use client'

import React, { useState, useEffect } from 'react'
import { Ticket, Music, Headphones } from 'lucide-react'
import DatesFestival from '@/components/DatesFestival'

function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })
  
  useEffect(() => {
    const festivalStart = new Date('2027-07-24T00:00:00')
    const timer = setInterval(() => {
      const now = new Date()
      const difference = festivalStart.getTime() - now.getTime()
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        })
      }
    }, 1000)
    return () => clearInterval(timer)
  }, [])
  
  return (
    <div className="flex justify-center gap-2 md:gap-4">
      {[
        { value: timeLeft.days, label: 'jours' },
        { value: timeLeft.hours, label: 'heures' },
        { value: timeLeft.minutes, label: 'min' },
        { value: timeLeft.seconds, label: 'sec' }
      ].map((item, i) => (
        <div key={i} className="text-center">
          <div className="w-12 h-12 md:w-16 md:h-16 rounded-xl flex items-center justify-center text-lg md:text-2xl font-bold shadow-lg" style={{ backgroundColor: 'rgba(114, 47, 55, 0.6)', color: '#d4af37', border: '1px solid rgba(212, 175, 55, 0.3)' }}>
            {item.value}
          </div>
          <span className="text-xs mt-1 block" style={{ color: '#d4af37' }}>{item.label}</span>
        </div>
      ))}
    </div>
  )
}

export default function Billetterie() {
  return (
    <div className="min-h-screen">
      <title>Billetterie - Jazz en Tech 2027</title>

      <section className="text-white pt-36 pb-8 sm:pt-40 sm:pb-12 md:pt-44 md:pb-16">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4" style={{ backgroundColor: 'rgba(212, 175, 55, 0.15)', border: '1px solid #d4af37' }}>
            <Ticket className="w-4 h-4" style={{ color: '#d4af37' }} aria-hidden="true" />
            <span className="text-sm font-semibold text-white">12ème ÉDITION</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-white">
            Billetterie 2027
          </h1>
          <p className="text-base sm:text-lg max-w-3xl mx-auto" style={{ color: '#f7f3e9' }}>
            Ouverture prochaine de la billetterie
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 pb-12 md:pb-16">
        <div className="max-w-5xl mx-auto space-y-8">
          <DatesFestival />

          <section className="rounded-2xl p-8" style={{ backgroundColor: 'rgba(212, 175, 55, 0.1)' }}>
            <h2 className="text-center text-xl font-bold mb-6 text-white">⏰ Le festival approche !</h2>
            <CountdownTimer />
          </section>

          <section className="rounded-2xl p-6" style={{ border: '1px solid rgba(212, 175, 55, 0.2)', backgroundColor: 'rgba(26, 26, 26, 0.3)' }}>
            <h3 className="font-bold mb-6 text-center text-lg text-white">🎧 Besoin d'aide ?</h3>
            <div className="grid sm:grid-cols-2 gap-6 max-w-xl mx-auto">
              <div className="text-center p-4 rounded-xl" style={{ backgroundColor: 'rgba(212, 175, 55, 0.1)' }}>
                <Headphones className="w-8 h-8 mx-auto mb-2" style={{ color: '#d4af37' }} />
                <p className="font-semibold text-white">Assistance billetterie</p>
                <a href="mailto:billetterie@jazzentech.com" className="text-sm" style={{ color: '#d4af37' }}>billetterie@jazzentech.com</a>
              </div>
              <div className="text-center p-4 rounded-xl" style={{ backgroundColor: 'rgba(114, 47, 55, 0.2)' }}>
                <Music className="w-8 h-8 mx-auto mb-2" style={{ color: '#d4af37' }} />
                <p className="font-semibold text-white">Service client</p>
                <p className="text-sm font-bold" style={{ color: '#d4af37' }}>+33 6 01 86 46 72</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
