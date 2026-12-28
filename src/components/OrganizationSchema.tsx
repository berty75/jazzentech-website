// PATH: src/components/OrganizationSchema.tsx
import { EDITION } from '@/lib/edition'

// Données structurées de l'organisation et du festival (schema.org).
// Complète le MusicEvent des fiches artistes : celles-ci décrivent CHAQUE concert,
// ceci décrit QUI organise et QUOI — ce qui permet à Google d'afficher un panneau
// de connaissance et de relier tous les concerts à une même entité.
export default function OrganizationSchema() {
  const org = {
    '@context': 'https://schema.org',
    '@type': 'MusicGroup',
    '@id': 'https://jazzentech.com/#organization',
    name: 'Jazz en Tech',
    alternateName: 'Festival Jazz en Tech',
    description:
      "Festival de jazz organisé chaque été à Céret et Saint-Génis-des-Fontaines " +
      "dans les Pyrénées-Orientales. Concerts en plein air, podiums gratuits dans " +
      "les rues et têtes d'affiche internationales.",
    url: 'https://jazzentech.com',
    logo: {
      '@type': 'ImageObject',
      url: 'https://jazzentech.com/apple-touch-icon.png',
    },
    email: 'contactjazzentech@gmail.com',
    foundingDate: '2018-01-23',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '10 rue Companyo',
      addressLocality: 'Céret',
      postalCode: '66400',
      addressRegion: 'Pyrénées-Orientales',
      addressCountry: 'FR',
    },
    areaServed: {
      '@type': 'Place',
      name: 'Céret, Pyrénées-Orientales',
    },
    sameAs: [
      'https://www.facebook.com/festivaljazzentech',
      'https://www.instagram.com/festivaljazzentech',
    ],
    // Identifiants officiels de l'association loi 1901
    identifier: [
      { '@type': 'PropertyValue', name: 'SIRET', value: '838 417 012 00013' },
      { '@type': 'PropertyValue', name: 'RNA', value: 'W662007356' },
    ],
  }

  // Le festival en cours. Artistes et billets seront ajoutés avec le programme.
  const lieu = (name: string, addressLocality: string, postalCode: string) => ({
    '@type': 'Place',
    name,
    address: {
      '@type': 'PostalAddress',
      addressLocality,
      postalCode,
      addressRegion: 'Pyrénées-Orientales',
      addressCountry: 'FR',
    },
  })
  const festival = {
    '@context': 'https://schema.org',
    '@type': 'Festival',
    '@id': `https://jazzentech.com/#festival${EDITION.annee}`,
    name: `Jazz en Tech ${EDITION.annee} — ${EDITION.numero}`,
    description:
      '12ème édition du festival Jazz en Tech : Saint-Génis-des-Fontaines les 24, 25 et 26 juillet, ' +
      'Céret les 3, 4, 5, 6 et 7 août 2027.',
    startDate: EDITION.debut,
    endDate: EDITION.fin,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    image: EDITION.affichePartage,
    url: 'https://jazzentech.com/programmation',
    location: [
      lieu('Cloître de Saint-Génis-des-Fontaines', 'Saint-Génis-des-Fontaines', '66740'),
      lieu('Place de la République et arènes', 'Céret', '66400'),
    ],
    organizer: { '@id': 'https://jazzentech.com/#organization' },
  }

  // Site web (permet la recherche interne dans les résultats Google)
  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': 'https://jazzentech.com/#website',
    url: 'https://jazzentech.com',
    name: 'Jazz en Tech',
    inLanguage: 'fr-FR',
    publisher: { '@id': 'https://jazzentech.com/#organization' },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(festival) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />
    </>
  )
}
