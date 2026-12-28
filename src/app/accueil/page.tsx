// PATH: src/app/accueil/page.tsx
'use client'


import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Calendar, MapPin, Music, Users, Star } from 'lucide-react'
import DatesFestival from '@/components/DatesFestival'
import TitreSwing from '@/components/TitreSwing'
import { EDITION } from '@/lib/edition'

export default function Home() {
  return (
    <>
      <div className="min-h-screen">
        {/* Hero Section */}
        <header className="text-white pt-36 pb-8 sm:pt-40 sm:pb-12 md:pt-44 md:pb-16 lg:pb-24 relative overflow-hidden min-h-[80vh] md:min-h-screen flex items-center">
          {/* Éléments artistiques de fond */}
          <div className="absolute inset-0 opacity-10" aria-hidden="true">
            <div className="absolute top-20 left-20 w-64 h-64 rounded-full blur-3xl animate-pulse" style={{ backgroundColor: '#d4af37' }}></div>
            <div className="absolute bottom-20 right-20 w-80 h-80 rounded-full blur-3xl animate-pulse delay-1000" style={{ backgroundColor: '#b87333' }}></div>
          </div>
          
          {/* Formes géométriques animées */}
          <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
            <div className="absolute top-16 right-16 w-6 h-6 md:w-8 md:h-8 border border-yellow-300/30 rotate-45 animate-spin-slow"></div>
            <div className="absolute bottom-16 left-16 w-4 h-4 md:w-6 md:h-6 border animate-bounce-slow" style={{ borderColor: 'rgba(212, 175, 55, 0.5)' }}></div>
            <div className="absolute top-1/2 right-8 w-3 h-3 md:w-4 md:h-4 transform rotate-45 animate-pulse" style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)' }}></div>
            <div className="absolute top-1/4 left-1/4 w-2 h-2 md:w-3 md:h-3 rotate-45 animate-float" style={{ backgroundColor: 'rgba(255, 255, 255, 0.3)' }}></div>
            <div className="absolute bottom-1/3 right-1/3 w-4 h-4 md:w-5 md:h-5 border animate-spin-slow" style={{ borderColor: 'rgba(184, 115, 51, 0.4)' }}></div>
          </div>
          
          <div className="container mx-auto px-4 relative z-10">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <div className="order-2 lg:order-1">
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 text-white leading-tight">
                  <TitreSwing texte="Jazz en Tech 2027" />
                </h1>
                
                <p className="text-base sm:text-lg md:text-xl mb-3 max-w-2xl" style={{ color: '#f7f3e9' }}>
                  Le festival qui fait swinguer les Pyrénées Orientales 
                </p>
                
                <p className="text-sm sm:text-base mb-6 md:mb-8 font-medium" style={{ color: '#d4af37' }}>
                  12ème édition • Bientôt le programme définitif
                </p>
                
                <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                  <Link
                    href="/billetterie"
                    className="inline-block px-4 sm:px-6 md:px-8 py-3 rounded-lg font-bold hover:opacity-90 transition-all duration-300 transform hover:scale-105 shadow-lg text-center text-sm sm:text-base"
                    style={{ backgroundColor: '#d4af37', color: '#1a1a1a' }}
                  >
                    Billetterie
                  </Link>
                  <Link
                    href="#dates"
                    className="inline-block border-2 px-4 sm:px-6 md:px-8 py-3 rounded-lg font-bold hover:opacity-90 transition-all duration-300 transform hover:scale-105 text-center text-sm sm:text-base"
                    style={{ borderColor: '#f7f3e9', color: '#f7f3e9' }}
                  >
                    Les dates 2027
                  </Link>
                </div>
              </div>
              
              <div className="order-1 lg:order-2 flex justify-center items-start opacity-0 animate-[fadeIn_1s_ease-in_0.5s_forwards]">
                <div className="relative group w-full max-w-sm lg:max-w-md">
                  <Image
                    src={EDITION.affiche}
                    alt="Affiche Jazz en Tech 2027, 12ème édition : Saint-Génis-des-Fontaines les 24, 25 et 26 juillet, Céret les 3, 4, 5, 6 et 7 août"
                    className="w-full rounded-2xl shadow-2xl hover:scale-105 transition-transform duration-500"
                    priority={true}
                    width={400}
                    height={600}
                  />
                  
                  {/* Badge édition */}
                  <div className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 md:-top-4 md:-right-4 w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center font-bold shadow-xl" style={{ background: 'linear-gradient(45deg, #d4af37, #b87333)', color: '#1a1a1a' }}>
                    <div className="text-center">
                      <div className="text-xs sm:text-xs md:text-sm">12ème</div>
                      <div className="text-xs sm:text-xs md:text-sm">édition</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main>
          {/* Section dates du festival */}
          <section id="dates" className="py-16 md:py-24 scroll-mt-28" aria-labelledby="dates-heading">
            <div className="container mx-auto px-4">
              <div className="text-center mb-10">
                <h2 id="dates-heading" className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 text-white">
                  Les dates du festival 2027
                </h2>
                <p className="text-sm sm:text-base max-w-2xl mx-auto" style={{ color: '#f7f3e9' }}>
                  Bientôt le programme définitif
                </p>
              </div>
              <DatesFestival />
            </div>
          </section>

          {/* Section concerts gratuits */}
          <section className="py-12 md:py-16" aria-labelledby="gratuits-heading">
            <div className="max-w-5xl mx-auto px-4">
              <div
                className="rounded-2xl p-6 md:p-10 text-center"
                style={{ border: '1px solid rgba(212, 175, 55, 0.3)', backgroundColor: 'rgba(114, 47, 55, 0.4)' }}
              >
                <div
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-5"
                  style={{ backgroundColor: 'rgba(212, 175, 55, 0.15)', border: '1px solid #d4af37' }}
                >
                  <Music className="w-4 h-4" style={{ color: '#d4af37' }} />
                  <span className="text-sm font-semibold" style={{ color: '#d4af37' }}>
                    Accès libre • Du 3 au 7 août
                  </span>
                </div>
                <h2 id="gratuits-heading" className="text-2xl md:text-4xl font-bold text-white mb-4">
                  Concerts gratuits dans les rues de Céret
                </h2>
                <p className="text-base md:text-lg max-w-2xl mx-auto mb-7" style={{ color: '#f7f3e9', opacity: 0.9 }}>
                  Tous les jours, les 3, 4, 5, 6 et 7 août 2027.
                  <br />
                  Rendez-vous prochainement pour les lieux.
                </p>
                <Link
                  href="/concerts-gratuits"
                  className="inline-flex items-center gap-2 px-6 md:px-8 py-3 md:py-4 rounded-xl font-bold transition-all duration-300 transform hover:scale-105 shadow-xl text-sm sm:text-base"
                  style={{ backgroundColor: '#d4af37', color: '#1a1a1a' }}
                >
                  <MapPin className="w-5 h-5" />
                  Voir les concerts gratuits
                </Link>
              </div>
            </div>
          </section>

          {/* Section À propos */}
          <section className="py-12 md:py-16 relative overflow-hidden" aria-labelledby="about-heading">
            <div className="absolute inset-0 opacity-10" aria-hidden="true">
              <div className="absolute top-10 left-10 w-20 h-20 md:w-32 md:h-32 border-2 rounded-full animate-spin-slow" style={{ borderColor: '#d4af37' }}></div>
              <div className="absolute bottom-20 right-20 w-16 h-16 md:w-24 md:h-24 border-2 rounded-full animate-spin-slow delay-1000" style={{ borderColor: '#b87333' }}></div>
              <div className="absolute top-1/2 right-10 w-12 h-12 md:w-20 md:h-20 border-2 rounded-full animate-spin-slow delay-500" style={{ borderColor: '#d4af37' }}></div>
            </div>

            <div className="container mx-auto px-4 relative z-10">
              <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
                <div>
                  <h2 id="about-heading" className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 md:mb-6 text-white">
                    Un festival <span style={{ color: '#d4af37' }}>unique</span>
                  </h2>
                  <p className="text-sm sm:text-base md:text-lg leading-relaxed mb-6 md:mb-8" style={{ color: '#f7f3e9' }}>
                    Une expérience musicale immersive qui repousse les frontières de l&#39;art.
                  </p>
                  <Link 
                    href="/mot-du-president"
                    className="inline-flex items-center font-semibold group transition-colors hover:opacity-80 text-sm sm:text-base"
                    style={{ color: '#d4af37' }}
                    aria-label="Découvrir la vision du festival Jazz en Tech"
                  >
                    Découvrir notre vision 
                    <span className="ml-2 transform group-hover:translate-x-2 transition-transform" aria-hidden="true">→</span>
                  </Link>
                </div>
                
                <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto">
                  <div className="text-center">
                    <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-3 shadow-lg mx-auto" style={{ backgroundColor: 'rgba(26, 26, 26, 0.6)', border: '1px solid rgba(212, 175, 55, 0.3)' }}>
                      <Music className="w-8 h-8" style={{ color: '#d4af37' }} aria-hidden="true" />
                    </div>
                    <div className="text-sm font-bold text-white">Artistes</div>
                    <div className="text-xs" style={{ color: '#d4af37' }}>Exceptionnels</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-3 shadow-lg mx-auto" style={{ backgroundColor: 'rgba(114, 47, 55, 0.6)', border: '1px solid rgba(212, 175, 55, 0.3)' }}>
                      <Users className="w-8 h-8 text-white" aria-hidden="true" />
                    </div>
                    <div className="text-sm font-bold text-white">Public</div>
                    <div className="text-xs" style={{ color: '#d4af37' }}>Passionné</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-3 shadow-lg mx-auto" style={{ backgroundColor: '#d4af37' }}>
                      <Star className="w-8 h-8" style={{ color: '#1a1a1a' }} aria-hidden="true" />
                    </div>
                    <div className="text-sm font-bold text-white">Expérience</div>
                    <div className="text-xs" style={{ color: '#d4af37' }}>Unique</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-3 shadow-lg mx-auto" style={{ backgroundColor: '#b87333' }}>
                      <Calendar className="w-8 h-8 text-white" aria-hidden="true" />
                    </div>
                    <div className="text-sm font-bold text-white">Événements</div>
                    <div className="text-xs" style={{ color: '#d4af37' }}>Inoubliables</div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* CTA final */}
          <section className="py-12 md:py-16 text-white relative overflow-hidden" aria-labelledby="cta-heading">
            <div className="absolute inset-0 opacity-20" aria-hidden="true">
              <div className="absolute top-10 left-10 w-32 h-32 md:w-40 md:h-40 border rounded-full animate-pulse" style={{ borderColor: '#f7f3e9' }}></div>
              <div className="absolute top-32 right-20 w-24 h-24 md:w-32 md:h-32 border rounded-full animate-pulse delay-1000" style={{ borderColor: '#1a1a1a' }}></div>
              <div className="absolute bottom-20 left-1/3 w-36 h-36 md:w-48 md:h-48 border rounded-full animate-pulse delay-500" style={{ borderColor: '#f7f3e9' }}></div>
            </div>
            
            <div className="container mx-auto px-4 text-center relative z-10">
              <h2 id="cta-heading" className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 md:mb-6">
                Prêt pour cette 12ème édition ?
              </h2>
              <p className="text-base sm:text-lg md:text-xl mb-6 md:mb-8 max-w-2xl mx-auto" style={{ color: '#f7f3e9' }}>
                Bientôt le programme définitif et l&apos;ouverture de la billetterie.
              </p>
              <Link 
                href="/billetterie"
                className="inline-block px-4 sm:px-6 md:px-8 py-3 md:py-4 rounded-xl font-bold hover:opacity-90 transition-all duration-300 transform hover:scale-105 shadow-2xl text-sm sm:text-base"
                style={{ backgroundColor: '#d4af37', color: '#1a1a1a' }}
              >
                Billetterie
              </Link>
            </div>
          </section>
        </main>
      </div>
    </>
  )
}