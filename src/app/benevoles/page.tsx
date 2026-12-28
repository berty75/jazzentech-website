// PATH: src/app/benevoles/page.tsx
import { Metadata } from 'next'
import Image from 'next/image'
import BenevoleForm from '@/components/BenevoleForm'

export const metadata: Metadata = {
  title: 'Devenir bénévole',
  description:
    "Devenez bénévole au festival Jazz en Tech 2027 : Saint-Génis-des-Fontaines du 24 au 26 juillet, Céret du 3 au 7 août. Quelques heures ou plusieurs jours, sans expérience particulière.",
}

const INFOS = [
  { titre: 'Combien de temps', lignes: ['De quelques heures à plusieurs jours'] },
  { titre: 'Où et quand', lignes: ['Saint-Génis, du 24 au 26 juillet', 'Céret, du 3 au 7 août'] },
  { titre: 'Ce qui est offert', lignes: ["Les repas et l'accès aux concerts"] },
]

const MISSIONS = [
  'Aider à monter et démonter',
  'Tenir la buvette quelques heures',
  'Orienter les gens qui cherchent leur chemin',
  "Donner un coup de main là où c'est nécessaire",
]

export default function Benevoles() {
  return (
    <div className="min-h-screen" style={{ color: '#f7f3e9' }}>
      {/* Le haut laisse la place au grand logo du festival, en haut à gauche */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-40 md:pt-64 pb-16 md:pb-24 space-y-8 md:space-y-12">
        {/* Accroche */}
        <section className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div>
            <h1
              className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-white mb-5"
            >
              Devenez bénévole
            </h1>
            <p className="text-lg md:text-xl leading-relaxed mb-7 max-w-xl">
              Rejoignez l&apos;aventure Jazz en Tech et vivez le festival de l&apos;intérieur !
              Pas besoin d&apos;expérience particulière, juste l&apos;envie de contribuer.
            </p>
            <a
              href="#inscription"
              className="inline-block px-7 py-4 rounded-xl font-bold text-base md:text-lg transition-opacity hover:opacity-90"
              style={{ backgroundColor: '#d4af37', color: '#1a1a1a' }}
            >
              Je me propose
            </a>
          </div>
          <Image
            src="https://res.cloudinary.com/dpgfensnv/image/upload/v1757764875/benevoles_cwdmh1.jpg"
            alt="Des musiciens et l'équipe installent la scène du festival"
            width={1200}
            height={800}
            priority
            sizes="(max-width: 1024px) 100vw, 550px"
            className="w-full h-56 sm:h-72 lg:h-96 object-cover rounded-2xl"
          />
        </section>

        {/* En pratique */}
        <section
          aria-label="En pratique"
          className="grid md:grid-cols-3 gap-7 md:gap-10 p-6 md:p-8 rounded-2xl"
          style={{ backgroundColor: 'rgba(26, 26, 26, 0.5)', border: '1px solid rgba(212, 175, 55, 0.3)' }}
        >
          {INFOS.map((info) => (
            <div key={info.titre}>
              <h2 className="text-base font-semibold mb-1.5" style={{ color: '#d4af37' }}>
                {info.titre}
              </h2>
              {info.lignes.map((ligne) => (
                <p key={ligne} className="text-lg leading-normal">{ligne}</p>
              ))}
            </div>
          ))}
        </section>

        {/* Missions */}
        <section
          className="grid lg:grid-cols-2 gap-8 lg:gap-16 p-6 md:p-8 rounded-2xl"
          style={{ backgroundColor: 'rgba(26, 26, 26, 0.5)', border: '1px solid rgba(212, 175, 55, 0.3)' }}
        >
          <div>
            <h2
              className="text-2xl md:text-3xl font-bold leading-tight text-white mb-4"
            >
              Un coup de main, à votre rythme
            </h2>
            <p className="text-base md:text-lg leading-relaxed max-w-xl">
              Un festival, et surtout un festival de jazz fonctionne avec la passion de bénévoles
              qui en sont le carburant. On se débrouille ensemble, dans la bonne humeur.
            </p>
          </div>
          <ul>
            {MISSIONS.map((mission, i) => (
              <li
                key={mission}
                className="py-4 text-lg"
                style={i > 0 ? { borderTop: '1px solid rgba(247, 243, 233, 0.2)' } : undefined}
              >
                {mission}
              </li>
            ))}
          </ul>
        </section>

        {/* Inscription */}
        <section
          id="inscription"
          className="scroll-mt-40 rounded-2xl p-5 sm:p-8 lg:p-12 grid lg:grid-cols-5 gap-8 lg:gap-12"
          style={{ backgroundColor: '#f7f3e9', color: '#1a1a1a' }}
        >
          <div className="lg:col-span-2">
            <h2
              className="text-2xl md:text-3xl font-bold leading-tight mb-4"
              style={{ color: '#722f37' }}
            >
              Envie de nous rejoindre&nbsp;?
            </h2>
            <p className="text-base md:text-lg leading-relaxed mb-5">
              Laissez-nous vos coordonnées, nous vous recontactons.
            </p>
            <p className="text-base leading-relaxed">
              Ou par email :<br />
              <a
                href="mailto:contactjazzentech@gmail.com"
                className="font-semibold underline break-words"
                style={{ color: '#722f37' }}
              >
                contactjazzentech@gmail.com
              </a>
            </p>
          </div>
          <div className="lg:col-span-3">
            <BenevoleForm />
          </div>
        </section>
      </div>
    </div>
  )
}
