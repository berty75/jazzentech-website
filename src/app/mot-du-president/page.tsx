// PATH: src/app/mot-du-president/page.tsx
import { Music, Calendar } from 'lucide-react'
import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { EDITION } from '@/lib/edition'

export const metadata: Metadata = {
  title: 'Mot du Président',
  description: 'Message du président Alain Brunet pour la 12ème édition du festival Jazz en Tech, en 2027.'
}

// Lettre d'Alain Brunet, édition 2027 — reproduite mot pour mot, ne pas corriger.
const TITRE_LETTRE = "Jazz en Tech : bientôt 2027 et tous les jazz en fête !"
const LETTRE = [
  "Chers ami.e.s fidèles de Jazz en Tech,",
  "Toute l’équipe de votre festival se joint à moi pour vous souhaiter une heureuse année 2027.",
  "De notre côté, nous savons ce que vous nous avez apporté comme joies en 2026. En venant nombreux, en nous faisant partager votre enthousiasme…",
  "Cela nous a donné de grandes ambitions pour 2027, croyez-le bien.",
  "L’édition nouvelle se prépare très activement. Elle aura une ampleur plus grande que celle qui vient de s’achever, tant dans la programmation que dans la durée.",
  "Elle vous sera dévoilée dans quelques jours ; surveillez bien votre messagerie ! (Si vous êtes déjà venus et si nous détenons votre adresse bien sûr) et encore plus notre site qui va prendre de nouvelles couleurs très prochainement.",
  "Je peux vous dire aujourd’hui que nous aurons le plaisir d’accueillir des musiciens venus d’outre-Atlantique et qui marquent de leurs talents exceptionnels l’histoire du jazz !",
  "Jazz en Tech sera désormais par trois fois (au lieu de deux) au magnifique cloître de Saint-Génis-des-Fontaines (24,25,26 juillet) et aussi pendant cinq soirs à Céret (au lieu de quatre). Le premier toujours place de la République mais les suivants dans les historiques arènes de la ville. Et n’oubliez-pas qu’à Céret le jazz est présent tous les jours, (3, 4, 5, 6, 7 août) dans les plus beaux endroits de la ville pour des concerts gratuits, presque toute la journée.",
  "Enfin, sachez que nos tarifs seront toujours les moins chers que vous puissiez trouver cet été pour écouter les groupes exceptionnels que nous vous proposons. Et, en plus, vous pourrez profiter de préventes avec des réductions significatives et de pass pour 2,3,4 concerts",
  "Jazz en Tech se veut un festival de grande qualité : ouvert à toutes et à tous. Cela fait partie de notre conception de la culture mais aussi, du jazz lui-même.",
  "A très bientôt",
]

export default function MotDuPresident() {
  return (
    <div className="min-h-screen">

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="text-white pt-36 pb-6 sm:pt-40 md:pt-52 md:pb-8">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-2">
                <div
                  className="inline-block px-3 md:px-4 py-2 rounded-full font-bold text-xs md:text-sm mb-4"
                  style={{ backgroundColor: '#d4af37', color: '#1a1a1a' }}
                >
                  🎺 12ème édition — 2027
                </div>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6 leading-tight text-white">
                  Mot du Président
                </h1>
                <p className="text-base sm:text-lg text-warm-cream leading-relaxed mb-4">
                  {TITRE_LETTRE}
                </p>
                <div className="flex items-center space-x-3 md:space-x-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-jazz-gold bg-opacity-20 rounded-full flex items-center justify-center">
                    <Music className="w-5 h-5 md:w-6 md:h-6 text-jazz-gold" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm md:text-base">Alain Brunet</p>
                    <p className="text-warm-cream text-xs md:text-sm opacity-80">Président de Jazz en Tech</p>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 mx-auto">
                  <Image
                    src="https://res.cloudinary.com/dpgfensnv/image/upload/f_auto,q_auto,w_800/alain-brunet_president.jpg"
                    alt="Alain Brunet, Président de Jazz en Tech"
                    width={320}
                    height={320}
                    className="w-full h-full object-cover rounded-2xl shadow-2xl"
                  />
                  <div
                    className="absolute -bottom-2 -right-2 md:-bottom-4 md:-right-4 w-16 h-16 md:w-20 md:h-20 bg-jazz-gold rounded-full flex items-center justify-center font-bold text-xs md:text-sm"
                    style={{ color: '#1a1a1a' }}
                  >
                    <div className="text-center">
                      <div className="text-xs">12ème</div>
                      <div className="text-xs">édition</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lettre complète */}
      <section className="pt-4 pb-12 md:pb-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">

              {/* Texte principal — mot pour mot */}
              <div className="lg:col-span-2 space-y-6">

                {/* Lettre du président — édition 2027 (verbatim) */}
                <div
                  className="rounded-2xl p-6 md:p-8"
                  style={{ backgroundColor: 'rgba(26, 26, 26, 0.5)', border: '1px solid rgba(212, 175, 55, 0.3)' }}
                >
                  <div className="space-y-5 text-stone-200 leading-relaxed text-base md:text-lg">
                    {LETTRE.map((paragraphe) => (
                      <p key={paragraphe}>{paragraphe}</p>
                    ))}
                  </div>
                </div>

                {/* Signature */}
                <div
                  className="rounded-2xl p-6 md:p-8"
                  style={{ backgroundColor: 'rgba(26, 26, 26, 0.5)', border: '1px solid rgba(212, 175, 55, 0.3)' }}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-jazz-red rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                      AB
                    </div>
                    <div>
                      <p className="font-bold text-white">Alain Brunet</p>
                      <p className="text-sm" style={{ color: '#d4af37' }}>Président de Jazz en Tech</p>
                    </div>
                  </div>
                </div>

                {/* Pourquoi soutenir */}
                <div
                  className="rounded-2xl p-6 md:p-8"
                  style={{ backgroundColor: 'rgba(26, 26, 26, 0.5)', border: '1px solid rgba(212, 175, 55, 0.3)' }}
                >
                  <h2 className="text-xl md:text-2xl font-bold text-white mb-6 flex items-center gap-3">
                    <Music className="w-5 h-5 text-jazz-gold flex-shrink-0" />
                    Pourquoi soutenir Jazz en Tech
                  </h2>
                  <ul className="space-y-4 text-stone-200 leading-relaxed text-base md:text-lg">
                    <li className="flex items-start gap-3">
                      <span className="text-jazz-gold mt-1 flex-shrink-0">◆</span>
                      <p>
                        Parce que Jazz en Tech veut vous offrir, année après année, une
                        programmation exigeante, éclectique, portée par des artistes nationaux et
                        internationaux de très haut niveau.
                      </p>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-jazz-gold mt-1 flex-shrink-0">◆</span>
                      <p>
                        Parce que nous voulons continuer à vous proposer des concerts à prix
                        abordables, restant accessibles au plus grand nombre.
                      </p>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-jazz-gold mt-1 flex-shrink-0">◆</span>
                      <p>
                        Parce que notre objectif est et sera de vous offrir toujours mieux, et qu'au-delà
                        du jazz et du spectacle vivant, Jazz en Tech se veut un festival humaniste,
                        écoresponsable, respectueux de l'environnement, soutenant l'égalité homme
                        femme et s'associant à la lutte contre toutes violences et exclusions.
                      </p>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-jazz-gold mt-1 flex-shrink-0">◆</span>
                      <p>
                        Toute l'équipe de Jazz en Tech vous remercie très sincèrement par avance
                        de votre précieux soutien.
                      </p>
                    </li>
                  </ul>
                </div>

              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1">
                <div className="lg:sticky lg:top-8 space-y-4 md:space-y-6">

                  {/* Dates */}
                  <div
                    className="rounded-2xl p-4 md:p-6"
                    style={{ backgroundColor: 'rgba(26, 26, 26, 0.5)', border: '1px solid rgba(212, 175, 55, 0.3)' }}
                  >
                    <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-jazz-gold" />
                      Dates 2027
                    </h3>
                    <div className="space-y-3 text-sm">
                      {EDITION.lieux.map((l) => (
                        <div key={l.ville} className="rounded-lg p-3" style={{ backgroundColor: 'rgba(212,175,55,0.07)' }}>
                          <p className="font-bold text-jazz-gold text-xs">{l.dates}</p>
                          <p className="text-white font-semibold text-xs mt-0.5">{l.ville}</p>
                          <p className="text-stone-400 text-xs mt-0.5">{l.lieu}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Déduction fiscale */}
                  <div
                    className="rounded-2xl p-4 md:p-6 text-center"
                    style={{ backgroundColor: 'rgba(212, 175, 55, 0.08)', border: '1px solid rgba(212, 175, 55, 0.3)' }}
                  >
                    <div className="text-4xl font-bold text-jazz-gold mb-1">66%</div>
                    <p className="text-white text-sm font-semibold mb-2">de déduction fiscale</p>
                    <p className="text-stone-400 text-xs leading-relaxed">
                      Un don de 100 € ne vous coûte réellement que 34 €
                      après déduction d'impôt (art. 200 du CGI).
                    </p>
                  </div>

                  {/* CTA soutenir */}
                  <div
                    className="text-white rounded-2xl p-4 md:p-6 text-center"
                    style={{ backgroundColor: 'rgba(114, 47, 55, 0.5)', border: '1px solid rgba(212, 175, 55, 0.3)' }}
                  >
                    <h4 className="font-bold mb-2 text-sm">Soutenez le festival</h4>
                    <p className="text-xs text-warm-cream mb-4">
                      Chaque don contribue directement à la programmation artistique
                    </p>
                    <Link
                      href="/soutenir"
                      className="inline-block font-bold px-5 py-3 rounded-xl hover:bg-yellow-400 transition-colors text-sm"
                      style={{ backgroundColor: '#d4af37', color: '#1a1a1a' }}
                    >
                      Faire un don →
                    </Link>
                  </div>

                  {/* Billetterie */}
                  <div
                    className="rounded-2xl p-4 md:p-6"
                    style={{ backgroundColor: 'rgba(26, 26, 26, 0.5)', border: '1px solid rgba(212, 175, 55, 0.3)' }}
                  >
                    <h4 className="font-bold text-white mb-3 text-sm">Billetterie</h4>
                    <p className="text-stone-400 text-xs mb-4">Ouverture prochaine</p>
                    <Link
                      href="/billetterie"
                      className="block text-center border font-semibold px-4 py-2 rounded-lg hover:bg-white hover:text-jazz-noir transition-colors text-sm"
                      style={{ borderColor: '#d4af37', color: '#d4af37' }}
                    >
                      Voir la billetterie
                    </Link>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}