// PATH: src/app/plan-site/page.tsx
import React from 'react'
import Link from 'next/link'
import { EDITION } from '@/lib/edition'
import { 
  Home, 
  User, 
  Music, 
  Users, 
  Heart, 
  Mail, 
  FileText, 
  Shield, 
  Cookie, 
  Map, 
  Building,
  Calendar,
  MapPin,
  Phone,
  Star,
  Ticket,
  Newspaper,
  Camera
} from 'lucide-react'

export default function PlanSite() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="text-white pt-36 pb-8 sm:pt-40 sm:pb-12 md:pt-44 md:pb-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-white">
            Plan du Site
          </h1>
          <p className="text-base sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed" style={{ color: '#f7f3e9' }}>
            Naviguez facilement dans l'univers Jazz en Tech grâce à notre plan de site complet
          </p>
          <div className="flex items-center justify-center mt-6">
            <div className="flex items-center space-x-2 bg-white bg-opacity-10 rounded-full px-4 py-2">
              <Map className="w-5 h-5" style={{ color: "#d4af37" }} />
              <span className="text-sm font-medium" style={{ color: '#f7f3e9' }}>Navigation simplifiée</span>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-6xl mx-auto">
          
          {/* Grille principale - RESPONSIVE */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-8 md:mb-12">
            
            {/* Pages principales */}
            <div 
              className="p-4 md:p-6 rounded-2xl transition-shadow"
              style={{ backgroundColor: 'rgba(26, 26, 26, 0.5)', border: '1px solid rgba(212, 175, 55, 0.3)' }}
            >
              <div className="flex items-center mb-4 md:mb-6">
                <Home className="w-6 h-6 mr-3" style={{ color: "#f7f3e9" }} />
                <h2 className="text-lg md:text-2xl font-semibold" style={{ color: '#f7f3e9' }}>Pages principales</h2>
              </div>
              
              <ul className="space-y-3 md:space-y-4 max-h-80 overflow-y-auto pr-2 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-amber-700/50 [&::-webkit-scrollbar-thumb]:rounded-full">
                <li>
                  <Link 
                    href="/accueil" 
                    className="flex items-center font-medium transition-all duration-300 hover:translate-x-1 text-sm md:text-base"
                    style={{ color: '#d4af37' }}
                  >
                    <Home className="w-4 h-4 mr-2" />
                    Accueil
                  </Link>
                </li>
                <li>
                  <Link 
                    href="/mot-du-president" 
                    className="flex items-center font-medium transition-all duration-300 hover:translate-x-1 text-sm md:text-base"
                    style={{ color: '#d4af37' }}
                  >
                    <User className="w-4 h-4 mr-2" />
                    Mot du Président
                  </Link>
                </li>
                <li>
                  <Link 
                    href="/programmation" 
                    className="flex items-center font-medium transition-all duration-300 hover:translate-x-1 text-sm md:text-base"
                    style={{ color: '#d4af37' }}
                  >
                    <Music className="w-4 h-4 mr-2" />
                    Programmation
                  </Link>
                </li>
                <li>
                  <Link 
                    href="/galerie" 
                    className="flex items-center font-medium transition-all duration-300 hover:translate-x-1 text-sm md:text-base"
                    style={{ color: '#d4af37' }}
                  >
                    <Camera className="w-4 h-4 mr-2" />
                    Galerie Photos
                  </Link>
                </li>
                <li>
                  <Link 
                    href="/billetterie" 
                    className="flex items-center font-medium transition-all duration-300 hover:translate-x-1 text-sm md:text-base"
                    style={{ color: '#d4af37' }}
                  >
                    <Ticket className="w-4 h-4 mr-2" />
                    Billetterie
                  </Link>
                </li>
                <li>
                  <Link 
                    href="/benevoles" 
                    className="flex items-center font-medium transition-all duration-300 hover:translate-x-1 text-sm md:text-base"
                    style={{ color: '#d4af37' }}
                  >
                    <Heart className="w-4 h-4 mr-2" />
                    Devenir Bénévole
                  </Link>
                </li>
                <li>
                  <Link 
                    href="/soutenir" 
                    className="flex items-center font-medium transition-all duration-300 hover:translate-x-1 text-sm md:text-base"
                    style={{ color: '#d4af37' }}
                  >
                    <Heart className="w-4 h-4 mr-2" />
                    Soutenir le Festival
                  </Link>
                </li>
                <li>
                  <Link 
                    href="/dossier-presse" 
                    className="flex items-center font-medium transition-all duration-300 hover:translate-x-1 text-sm md:text-base"
                    style={{ color: '#d4af37' }}
                  >
                    <Newspaper className="w-4 h-4 mr-2" />
                    Dossier de Presse
                  </Link>
                </li>
                <li>
                  <Link 
                    href="/contact" 
                    className="flex items-center font-medium transition-all duration-300 hover:translate-x-1 text-sm md:text-base"
                    style={{ color: '#d4af37' }}
                  >
                    <Mail className="w-4 h-4 mr-2" />
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Programme 2027 */}
            <div 
              className="p-4 md:p-6 rounded-2xl transition-shadow"
              style={{ backgroundColor: 'rgba(26, 26, 26, 0.5)', border: '1px solid rgba(212, 175, 55, 0.3)' }}
            >
              <div className="flex items-center mb-4 md:mb-6">
                <Star className="w-6 h-6 mr-3" style={{ color: "#f7f3e9" }} />
                <h2 className="text-lg md:text-2xl font-semibold" style={{ color: '#f7f3e9' }}>Programme 2027</h2>
              </div>
              
              <ul className="space-y-3 md:space-y-4 max-h-80 overflow-y-auto pr-2 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-amber-700/50 [&::-webkit-scrollbar-thumb]:rounded-full">
                {EDITION.lieux.map((l) => (
                  <li key={l.ville} className="rounded-lg p-3" style={{ backgroundColor: 'rgba(212,175,55,0.07)' }}>
                    <p className="text-xs font-bold uppercase" style={{ color: '#d4af37' }}>{l.dates}</p>
                    <p className="text-sm font-semibold text-white mt-1">{l.ville}</p>
                    <p className="text-xs text-stone-400 mt-0.5">{l.lieu}</p>
                  </li>
                ))}
              </ul>
              
              <div className="mt-4 pt-4 border-t border-opacity-20">
                <Link 
                  href="/programmation"
                  className="flex items-center font-medium transition-all duration-300 hover:translate-x-1 text-sm"
                  style={{ color: '#d4af37' }}
                >
                  <Music className="w-4 h-4 mr-2" />
                  Voir le programme →
                </Link>
              </div>
            </div>

            {/* Pages légales */}
            <div className="p-4 md:p-6 rounded-2xl transition-shadow" style={{ backgroundColor: 'rgba(26, 26, 26, 0.5)', border: '1px solid rgba(212, 175, 55, 0.3)' }}>
              <div className="flex items-center mb-4 md:mb-6">
                <Shield className="w-6 h-6 mr-3" style={{ color: "#f7f3e9" }} />
                <h2 className="text-lg md:text-2xl font-semibold" style={{ color: '#f7f3e9' }}>Informations légales</h2>
              </div>
              
              <ul className="space-y-3 md:space-y-4 max-h-80 overflow-y-auto pr-2 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-amber-700/50 [&::-webkit-scrollbar-thumb]:rounded-full">
                <li>
                  <Link 
                    href="/mentions-legales" 
                    className="flex items-center font-medium transition-all duration-300 hover:translate-x-1 text-sm md:text-base"
                    style={{ color: '#d4af37' }}
                  >
                    <FileText className="w-4 h-4 mr-2" />
                    Mentions Légales
                  </Link>
                </li>
                <li>
                  <Link 
                    href="/politique-confidentialite" 
                    className="flex items-center font-medium transition-all duration-300 hover:translate-x-1 text-sm md:text-base"
                    style={{ color: '#d4af37' }}
                  >
                    <Shield className="w-4 h-4 mr-2" />
                    Politique de Confidentialité
                  </Link>
                </li>
                <li>
                  <Link 
                    href="/politique-cookies" 
                    className="flex items-center font-medium transition-all duration-300 hover:translate-x-1 text-sm md:text-base"
                    style={{ color: '#d4af37' }}
                  >
                    <Cookie className="w-4 h-4 mr-2" />
                    Politique de Cookies
                  </Link>
                </li>
                <li>
                  <Link 
                    href="/plan-site" 
                    className="flex items-center font-medium transition-all duration-300 hover:translate-x-1 text-sm md:text-base"
                    style={{ color: '#d4af37' }}
                  >
                    <Map className="w-4 h-4 mr-2" />
                    Plan du Site
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Section billetterie et réservations */}
          <div className="grid md:grid-cols-2 gap-6 md:gap-8 mb-8 md:mb-12">
            
            {/* Billetterie et réservations */}
            <div 
              className="p-4 md:p-6 rounded-2xl transition-shadow"
              style={{ backgroundColor: 'rgba(212, 175, 55, 0.15)' }}
            >
              <div className="flex items-center mb-4 md:mb-6">
                <Ticket className="w-6 h-6 mr-3" style={{ color: "#f7f3e9" }} />
                <h2 className="text-lg md:text-2xl font-semibold" style={{ color: '#f7f3e9' }}>Billetterie & Réservations</h2>
              </div>
              
              <div className="space-y-3 md:space-y-4">
                <div 
                  className="p-3 md:p-4 rounded-lg border-l-4"
                  style={{ 
                    backgroundColor: 'rgba(26, 26, 26, 0.4)',
                    borderColor: '#d4af37'
                  }}
                >
                  <h3 className="font-semibold text-sm md:text-base mb-2" style={{ color: '#f7f3e9' }}>Concerts Payants</h3>
                  <p className="text-xs md:text-sm text-stone-300">Saint-Génis-des-Fontaines et Céret</p>
                  <p className="text-xs text-stone-400">Ouverture prochaine de la billetterie</p>
                </div>
                
                <div 
                  className="p-3 md:p-4 rounded-lg border-l-4"
                  style={{ 
                    backgroundColor: 'rgba(26, 26, 26, 0.4)',
                    borderColor: '#b87333'
                  }}
                >
                  <h3 className="font-semibold text-sm md:text-base mb-2" style={{ color: '#b87333' }}>
                    <Link href="/concerts-gratuits" className="hover:underline">Concerts Gratuits dans les rues de Céret</Link>
                  </h3>
                  <p className="text-xs md:text-sm text-stone-300">Du 3 au 7 août 2027 — lieux à venir</p>
                  <p className="text-xs text-amber-400 font-bold">🎉 ACCÈS LIBRE</p>
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t border-opacity-20">
                <Link 
                  href="/billetterie"
                  className="inline-flex items-center px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-300 transform hover:scale-105"
                  style={{ backgroundColor: '#722f37', color: '#f7f3e9' }}
                >
                  <Ticket className="w-4 h-4 mr-2" />
                  Accéder à la billetterie
                </Link>
              </div>
            </div>

            {/* Lieux du festival */}
            <div className="p-4 md:p-6 rounded-2xl transition-shadow" style={{ backgroundColor: 'rgba(26, 26, 26, 0.5)', border: '1px solid rgba(212, 175, 55, 0.3)' }}>
              <div className="flex items-center mb-4 md:mb-6">
                <MapPin className="w-6 h-6 mr-3" style={{ color: "#f7f3e9" }} />
                <h2 className="text-lg md:text-2xl font-semibold" style={{ color: '#f7f3e9' }}>Lieux du Festival</h2>
              </div>
              
              <div className="space-y-4">
                <div 
                  className="p-3 md:p-4 rounded-lg border-l-4"
                  style={{ 
                    backgroundColor: 'rgba(26, 26, 26, 0.4)',
                    borderColor: '#d4af37'
                  }}
                >
                  <h3 className="font-semibold text-sm md:text-base mb-2" style={{ color: '#f7f3e9' }}>Céret</h3>
                  <p className="text-xs md:text-sm text-stone-300 mb-1">3, 4, 5, 6 et 7 août 2027</p>
                  <p className="text-xs text-stone-400">Place de la République et arènes</p>
                  <div className="flex items-center text-xs text-stone-400 mt-2">
                    <MapPin className="w-3 h-3 mr-1" />
                    <span>Pyrénées-Orientales (66) — Capitale de l'art moderne</span>
                  </div>
                </div>
                
                <div 
                  className="p-3 md:p-4 rounded-lg border-l-4"
                  style={{ 
                    backgroundColor: 'rgba(26, 26, 26, 0.4)',
                    borderColor: '#d4af37'
                  }}
                >
                  <h3 className="font-semibold text-sm md:text-base mb-2" style={{ color: '#f7f3e9' }}>Saint-Génis-des-Fontaines</h3>
                  <p className="text-xs md:text-sm text-stone-300 mb-1">24, 25 et 26 juillet 2027</p>
                  <p className="text-xs text-stone-400">Cloître</p>
                  <div className="flex items-center text-xs text-stone-400 mt-2">
                    <MapPin className="w-3 h-3 mr-1" />
                    <span>Pyrénées-Orientales (66)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Section contact et informations */}
          <div className="grid md:grid-cols-2 gap-6 md:gap-8 mb-8 md:mb-12">
            
            {/* Contact & Réseaux */}
            <div className="p-4 md:p-6 rounded-2xl transition-shadow" style={{ backgroundColor: 'rgba(26, 26, 26, 0.5)', border: '1px solid rgba(212, 175, 55, 0.3)' }}>
              <div className="flex items-center mb-4 md:mb-6">
                <Mail className="w-6 h-6 mr-3" style={{ color: "#f7f3e9" }} />
                <h2 className="text-lg md:text-2xl font-semibold" style={{ color: '#f7f3e9' }}>Nous contacter</h2>
              </div>
              
              <div className="space-y-3 md:space-y-4">
                <div className="flex items-center">
                  <Mail className="w-4 h-4 mr-3" style={{ color: '#d4af37' }} />
                  <a 
                    href="mailto:contactjazzentech@gmail.com" 
                    className="font-medium hover:underline transition-colors text-sm md:text-base"
                    style={{ color: '#f7f3e9' }}
                  >
                    contactjazzentech@gmail.com
                  </a>
                </div>
                
                <div className="flex items-center">
                  <Phone className="w-4 h-4 mr-3" style={{ color: '#d4af37' }} />
                  <a 
                    href="tel:0608758767"
                    className="font-medium hover:underline transition-colors text-sm md:text-base"
                    style={{ color: '#f7f3e9' }}
                  >
                    06 08 75 87 67
                  </a>
                </div>
                
                <div className="flex items-center">
                  <Camera className="w-4 h-4 mr-3" style={{ color: "#d4af37" }} />
                  <span className="text-sm md:text-base" style={{ color: '#f7f3e9' }}>Réseaux sociaux (Facebook, Instagram)</span>
                </div>
                
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-3" style={{ color: "#d4af37" }} />
                  <span className="text-sm md:text-base" style={{ color: '#f7f3e9' }}>Céret & St-Génis-des-Fontaines (66)</span>
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t border-opacity-20">
                <Link 
                  href="/contact" 
                  className="inline-flex items-center px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-300 transform hover:scale-105"
                  style={{ backgroundColor: '#d4af37', color: '#722f37' }}
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Formulaire de contact
                </Link>
              </div>
            </div>

            {/* Dates importantes */}
            <div 
              className="p-4 md:p-6 rounded-2xl transition-shadow"
              style={{ backgroundColor: 'rgba(26, 26, 26, 0.5)', border: '1px solid rgba(212, 175, 55, 0.3)' }}
            >
              <div className="flex items-center mb-4 md:mb-6">
                <Calendar className="w-6 h-6 mr-3" style={{ color: "#f7f3e9" }} />
                <h2 className="text-lg md:text-2xl font-semibold" style={{ color: '#f7f3e9' }}>Dates importantes</h2>
              </div>
              
              <div className="space-y-3 md:space-y-4 max-h-80 overflow-y-auto pr-2 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-amber-700/50 [&::-webkit-scrollbar-thumb]:rounded-full">
                {EDITION.lieux.map((l) => (
                  <div key={l.ville} className="p-3 md:p-4 rounded-lg border-l-4" style={{ backgroundColor: 'rgba(26, 26, 26, 0.4)', borderColor: '#d4af37' }}>
                    <p className="font-semibold text-sm md:text-base" style={{ color: '#f7f3e9' }}>{l.dates}</p>
                    <p className="text-xs md:text-sm text-stone-300">{l.ville}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Information sur l'association */}
          <div 
            className="p-6 md:p-8 rounded-2xl text-white shadow-lg mb-8 md:mb-12"
            style={{ backgroundColor: '#722f37' }}
          >
            <div className="flex items-center mb-4 md:mb-6">
              <Building className="w-6 h-6 mr-3" style={{ color: "#f7f3e9" }} />
                <h2 className="text-xl md:text-2xl font-semibold" style={{ color: '#d4af37' }}>
                  À propos de Jazz en Tech
                </h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm md:text-base leading-relaxed mb-4" style={{ color: '#f7f3e9' }}>
                  Association loi 1901 créée pour promouvoir la rencontre entre la tradition jazz et l'innovation 
                  technologique. Notre festival propose une programmation unique mêlant artistes confirmés et 
                  découvertes musicales dans un cadre exceptionnel des Pyrénées-Orientales.
                </p>
                
                <div className="space-y-2">
                  <div className="flex items-center">
                    <div 
                      className="w-3 h-3 rounded-full mr-2"
                      style={{ backgroundColor: '#d4af37' }}
                    ></div>
                    <span className="text-xs md:text-sm" style={{ color: '#f7f3e9' }}>SIRET : 838 417 012 00013</span>
                  </div>
                  
                  <div className="flex items-center">
                    <div 
                      className="w-3 h-3 rounded-full mr-2"
                      style={{ backgroundColor: '#d4af37' }}
                    ></div>
                    <span className="text-xs md:text-sm" style={{ color: '#f7f3e9' }}>Président : Alain Brunet</span>
                  </div>
                </div>
              </div>
              
              <div className="grid sm:grid-cols-2 gap-3 md:gap-4">
                <div className="flex items-center">
                  <div 
                    className="w-3 h-3 rounded-full mr-2"
                    style={{ backgroundColor: '#d4af37' }}
                  ></div>
                  <span className="text-xs md:text-sm" style={{ color: '#f7f3e9' }}>12ème édition en 2027</span>
                </div>
                
                <div className="flex items-center">
                  <div 
                    className="w-3 h-3 rounded-full mr-2"
                    style={{ backgroundColor: '#d4af37' }}
                  ></div>
                  <span className="text-xs md:text-sm" style={{ color: '#f7f3e9' }}>8 soirées de concerts</span>
                </div>
                
                <div className="flex items-center">
                  <div 
                    className="w-3 h-3 rounded-full mr-2"
                    style={{ backgroundColor: '#d4af37' }}
                  ></div>
                  <span className="text-xs md:text-sm" style={{ color: '#f7f3e9' }}>3 lieux magiques</span>
                </div>
                
                <div className="flex items-center">
                  <div 
                    className="w-3 h-3 rounded-full mr-2"
                    style={{ backgroundColor: '#d4af37' }}
                  ></div>
                  <span className="text-xs md:text-sm" style={{ color: '#f7f3e9' }}>Concerts gratuits à Céret</span>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation rapide */}
          <div 
            className="text-center p-4 md:p-6 rounded-2xl"
            style={{ backgroundColor: 'rgba(26, 26, 26, 0.5)', border: '1px solid rgba(212, 175, 55, 0.3)' }}
          >
            <h3 className="text-lg md:text-xl font-semibold mb-4 md:mb-6" style={{ color: '#f7f3e9' }}>
              Navigation rapide
            </h3>
            
            <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-4">
              <Link 
                href="/billetterie"
                className="px-3 md:px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:scale-105 text-xs md:text-sm"
                style={{ backgroundColor: '#722f37', color: '#f7f3e9' }}
              >
                🎫 Billetterie
              </Link>
              
              <Link 
                href="/programmation"
                className="px-3 md:px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:scale-105 text-xs md:text-sm"
                style={{ backgroundColor: '#d4af37', color: '#722f37' }}
              >
                🎵 Programme
              </Link>
              
              <Link 
                href="/benevoles"
                className="px-3 md:px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:scale-105 text-xs md:text-sm"
                style={{ backgroundColor: '#b87333', color: '#f7f3e9' }}
              >
                🤝 Bénévolat
              </Link>
              
              <Link 
                href="/contact"
                className="px-3 md:px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:scale-105 text-xs md:text-sm"
                style={{ backgroundColor: '#722f37', color: '#f7f3e9' }}
              >
                📧 Contact
              </Link>
              
              <Link 
                href="/dossier-presse"
                className="px-3 md:px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:scale-105 text-xs md:text-sm"
                style={{ backgroundColor: '#d4af37', color: '#722f37' }}
              >
                📰 Presse
              </Link>
            </div>
            
            <p className="text-xs md:text-sm text-stone-300">
              🗺️ Cette page présente l'architecture complète du site Jazz en Tech
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}