import React from 'react'
import { Download, Newspaper, Quote, Calendar, Users, Award, ExternalLink, Image as ImageIcon, Phone, Mail } from 'lucide-react'
import { Metadata } from 'next'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'Dossier de Presse - Jazz en Tech 2025',
  description: 'Dossier de presse officiel du festival Jazz en Tech 2025. Informations pour les médias et journalistes.'
}

export default function DossierPresse() {
// Tableau coupuresPresse avec 13 images - ORDRE CHRONOLOGIQUE DÉCROISSANT
// Années affichées dans la revue de presse. Pour réafficher les éditions
// précédentes, ajouter leur année ici (ex. [2026, 2025, 2024]). Les articles
// restent dans le code, ils sont simplement masqués tant que leur année n'y est pas.
// Années affichées dans la revue de presse (de la plus récente à la plus ancienne).
const ANNEES_AFFICHEES = [2026, 2025, 2024]

const coupuresPresse = [
  // ARTICLES 2026 (les plus récents)
  {
    id: 33,
    journal: "Le Travailleur Catalan",
    date: "31 juillet 2026",
    titre: "Jazz en Tech, l'édition du centenaire",
    image: "https://res.cloudinary.com/dpgfensnv/image/upload/v1786969173/Travailleur-catalan.pdf",
    description: "La 11e édition de Jazz en Tech célèbre les centenaires de Miles Davis et John Coltrane, entre Saint-Génis-des-Fontaines et Céret."
  },
  {
    id: 34,
    journal: "Jazz News",
    date: "1 juillet 2026",
    titre: "Jazz en Tech 2026 (publicité)",
    image: "https://res.cloudinary.com/dpgfensnv/image/upload/v1786969170/Pub-Jazz-news.pdf",
    description: "Annonce de la 11e édition du festival Jazz en Tech dans Jazz News."
  },
  {
    id: 35,
    journal: "Jazz Magazine",
    date: "1 juillet 2026",
    titre: "Jazz en Tech 2026 (publicité)",
    image: "https://res.cloudinary.com/dpgfensnv/image/upload/v1786969170/Pub-Jazz-magazine.pdf",
    description: "Annonce de la 11e édition du festival Jazz en Tech dans Jazz Magazine."
  },
  {
    id: 36,
    journal: "Jazz News",
    date: "1 juillet 2026",
    titre: "Louise Knobil, l'étoile montante du jazz helvétique",
    image: "https://res.cloudinary.com/dpgfensnv/image/upload/v1786969168/Knobil-Jazz_news.pdf",
    description: "Portrait de la contrebassiste et chanteuse Louise Knobil, en concert à Saint-Génis-des-Fontaines pour Jazz en Tech 2026."
  },
  {
    id: 37,
    journal: "Jazz Magazine",
    date: "1 juillet 2026",
    titre: "Interview d'Alain Brunet, président de Jazz en Tech",
    image: "https://res.cloudinary.com/dpgfensnv/image/upload/v1786969167/Interview-Alain-Jazz-magazine.pdf",
    description: "Le président du festival revient sur la programmation et l'esprit de l'édition 2026, hommage à Miles Davis et John Coltrane."
  },
  {
    id: 38,
    journal: "Jazz Magazine",
    date: "1 juillet 2026",
    titre: "Dal Sasso Big Band à Céret",
    image: "https://res.cloudinary.com/dpgfensnv/image/upload/v1786969167/Dal_Sasso-Jazz_Magazine.pdf",
    description: "Le Dal Sasso Big Band présente « Africa Brass », hommage à John Coltrane, en concert à Céret le 6 août pour Jazz en Tech."
  },
  {
    id: 30,
    journal: "L'Indépendant",
    date: "1 février 2026",
    titre: "Jazz en Tech 2026 : quand Truffaz rencontre Miles Davis",
    image: "https://res.cloudinary.com/dpgfensnv/image/upload/jazz_en_tech_erik_truffaz_Indepedant.pdf",
    description: "Ce 1er février s'ouvrent les réservations du premier concert de la 11e édition de Jazz en Tech à Céret. Le trompettiste Erik Truffaz et le chanteur flamenco Antonio Lizana proposent « New Sketches of Spain », une relecture ambitieuse de l'œuvre de Miles Davis. Tarif préférentiel de 20 € au lieu de 25 jusqu'au 1er mars."
  },
  {
    id: 31,
    journal: "L'Indépendant",
    date: "2 février 2026",
    titre: "Nouvelle tête d'affiche pour Jazz en Tech",
    image: "https://res.cloudinary.com/dpgfensnv/image/upload/jazz_en_tech_2026_ladyva.pdf",
    description: "Ladyva, pianiste virtuose du boogie-woogie et du honky-tonk aux centaines de millions de vues, sera en concert le 7 août à Céret. Elle sera épaulée par le Barcelona Big Blues Band et son chef d'orchestre Ivan Kovacevic."
  },
  {
    id: 32,
    journal: "La Semaine du Roussillon",
    date: "23 juillet 2026",
    titre: "Hommage au sommet pour la 11e édition de Jazz en Tech",
    image: "https://res.cloudinary.com/dpgfensnv/image/upload/la_semaine_n1548.pdf",
    description: "La 11e édition de Jazz en Tech investit Saint-Génis-des-Fontaines et Céret entre le 26 juillet et le 7 août. Ce festival itinérant de jazz contemporain rend hommage aux centenaires de Miles Davis et John Coltrane, avec notamment Erik Truffaz et Antonio Lizana le 5 août, puis Ladyva le 7 août."
  },
  {
    id: 26,
    journal: "L'Indépendant - Eurorégion",
    date: "23 juillet 2026",
    titre: "Pour son ouverture, Jazz en Tech mise sur les jazzwomen",
    image: "https://res.cloudinary.com/dpgfensnv/image/upload/Ind%C3%A9pendant_2026_Knobil.pdf",
    description: "La 11e édition de Jazz en Tech avance en ordre serré. Un double hommage d'abord, s'articulant sur le centenaire de la naissance de Miles Davis et de John Coltrane. Les deux premiers soirs se tiennent à Saint-Génis-des-Fontaines."
  },
  {
    id: 27,
    journal: "L'Indépendant",
    date: "26 juillet 2026",
    titre: "Festival Jazz en Tech : le Knobil Trio en concert, lundi",
    image: "https://res.cloudinary.com/dpgfensnv/image/upload/Knobil_Ind%C3%A9p._26_07.pdf",
    description: "Contrebassiste, chanteuse et compositrice, Knobil (Louise Knobil, 26 ans) invite à plonger dans son univers où le jazz, le punk, les paillettes et la chanson française fusionnent avec une énergie pétillante et audacieuse."
  },
  {
    id: 28,
    journal: "La Semaine du Roussillon",
    date: "29 juillet 2026",
    titre: "L'agenda complet d'août",
    image: "https://res.cloudinary.com/dpgfensnv/image/upload/La_semaine.pdf",
    description: "Sorties, festivals, animations : l'agenda complet d'août. Jazz en Tech, Vallespir et Albères, du 28 juillet au 8 août."
  },
  {
    id: 29,
    journal: "Le TC",
    date: "24 juillet 2026",
    titre: "Jazz en Tech 2026 - Programme du festival",
    image: "https://res.cloudinary.com/dpgfensnv/image/upload/TC_Pub_JET.pdf",
    description: "Le programme 2026 : Saint-Génis-des-Fontaines les 26 et 27 juillet, Céret les 5, 6, 7 et 8 août. Erik Truffaz, Dal Sasso Big Band, Barcelona Big Blues Band et Akpé Motion rendent hommage à Miles Davis et John Coltrane."
  },

  // NOUVEAUX ARTICLES 2025 (les plus récents)
  {
    id: 14,
    journal: "Vallespir - L'Indépendant",
    date: "24 septembre 2025",
    titre: "Un « nouvel élan » pour le festival Jazz en Tech",
    image: "https://res.cloudinary.com/dpgfensnv/image/upload/un_nouvel_elan_festival.jpg",
    description: "Après avoir fêté en beauté mais surtout en musique, les 10 ans de Jazz en Tech, son président Alain Brunet et directeur artistique bénévole, fait le point sur cette édition anniversaire et les perspectives pour 2026."
  },
  {
    id: 15,
    journal: "Vallespir - L'Indépendant",
    date: "11 août 2025",
    titre: "Les boulevards au son du Jazz - Céret",
    image: "https://res.cloudinary.com/dpgfensnv/image/upload/v1759566725/ceret_en_jazz.jpg",
    description: "Les rues ont retenti de rythmes jazzy fort appréciés. À l'occasion de la 10e édition du festival Jazz en Tech, les groupes Triton 66 quintet, Florin Gugulica trio et Cavale trio se sont produits en musique semi-orale accessible dans différentes terrasses de cafés samedi 9 août."
  },


  {
    id: 10,
    journal: "L'Indépendant - Céret-Vallespir",
    date: "9 août 2025",
    titre: "Charlotte Planchou, une voix qui tutoie les anges du jazz",
    image: "https://res.cloudinary.com/dpgfensnv/image/upload/Jazz_en_Tech_2025_Planchou.jpg",
    description: "Avec la prestation à venir de Charlotte Planchou et de son quartet à Céret, le samedi 9 août de 21h sur la place de la République, on entre dans du haut niveau avec cette chanteuse qui n'hésite pas à porter sa voix en marge des normes."
  },
  {
    id: 13,
    journal: "L'Indépendant - Céret-Vallespir",
    date: "7 août 2025", 
    titre: "Quand Camille Bertault rencontre Jacky Terrasson sur la scène de Jazz en Tech",
    image: "https://res.cloudinary.com/dpgfensnv/image/upload/Jazz_en_tech_2025_Bertault.jpg",
    description: "Camille Bertault, une guest jazzy d'importance pour le pianiste Jacky Terrasson. Tous deux se retrouveront sur les planches de Jazz en Tech le vendredi 8 août, place de la République à Céret sur quelques titres qui trouveront preneur parmi la foule bienheureuse."
  },
  {
    id: 11,
    journal: "L'Indépendant - Céret-Vallespir", 
    date: "6 août 2025",
    titre: "Jacky Terrasson, pianiste de haut vol pour Jazz en Tech",
    image: "https://res.cloudinary.com/dpgfensnv/image/upload/Jazz_en_tech_2025_Terrasson.jpg",
    description: "Une sublime tête d'affiche s'invite le vendredi 8 août à 21h, place de la République, à Céret, pour les 10 ans de Jazz en Tech. El maestro, l'homme aux doigts qui voltigent, le jazzman new-yorkais, et bien plus que ça, Jacky Terrasson et son trio."
  },
  
  // JUILLET 2025
  {
    id: 12,
    journal: "L'Indépendant - Eurorégion",
    date: "25 juillet 2025",
    titre: "Une décennie de cascade de notes jazzy pour le Festival Jazz en Tech",
    image: "https://res.cloudinary.com/dpgfensnv/image/upload/Jazz_en_Tech_2025_Battista.jpg",
    description: "« J'ai 10 ans, si tu m'crois pas hé, t'ar ta gueule à la récré ». Du 27 juillet au 9 août, entrez dans la partition avec Stefano Di Battista et son « La Dolce Vita »."
  },
  
  // MAI 2025
  {
    id: 5,
    journal: "L'Indépendant - Eurorégion",
    date: "10 mai 2025",
    titre: "Le jazz du monde au rendez-vous des 10 ans du festival Jazz en Tech",
    image: "https://res.cloudinary.com/dpgfensnv/image/upload/euroregion-jazz-monde-page1.jpg",
    description: "Dossier spécial pour la 10ème édition avec une programmation exceptionnelle d'artistes internationaux."
  },
  {
    id: 9,
    journal: "FC",
    date: "Mai 2025",
    titre: "Jazz en Tech fête ses 10 ans",
    image: "https://res.cloudinary.com/dpgfensnv/image/upload/conference-presse-10ans.jpg",
    description: "Conférence de presse pour l'édition anniversaire du festival avec toute l'équipe organisatrice."
  },
  
  // 2025 (sans date précise)
  {
    id: 4,
    journal: "Jazz en Tech",
    date: "2025",
    titre: "Rencontre avec Alain Brunet",
    image: "https://res.cloudinary.com/dpgfensnv/image/upload/alain-brunet-interview.jpg",
    description: "Entretien avec le président du festival Jazz en Tech pour cette 10ème édition exceptionnelle."
  },
  {
    id: 6,
    journal: "Vallespir",
    date: "2025",
    titre: "Une soirée à Saint-Germain-des-Prés avec Alain Brunet",
    image: "https://res.cloudinary.com/dpgfensnv/image/upload/alain-brunet-saint-germain.jpg",
    description: "Le trompettiste se produit en l'église ce vendredi. Rencontre avec Alain Brunet et son univers musical."
  },
  {
    id: 7,
    journal: "Festival",
    date: "2025",
    titre: "Programmation Jazz en Tech - 10ème édition",
    image: "https://res.cloudinary.com/dpgfensnv/image/upload/programmation-10ans.jpg",
    description: "Découvrez la programmation complète de cette édition anniversaire avec tous les artistes."
  },
  {
    id: 8,
    journal: "Les Festivals",
    date: "2025",
    titre: "Charlotte Planchou - L'année des 10 ans !",
    image: "https://res.cloudinary.com/dpgfensnv/image/upload/charlotte-planchou-10ans.jpg",
    description: "Portrait de Charlotte Planchou, récemment nommée 'Vocaliste de l'année 2024' par Jazz Magazine."
  },
  
  // 2024 (plus anciens)
  {
    id: 1,
    journal: "L'Indépendant / Vallespir",
    date: "2024",
    titre: "D'une résidence musicale à la scène de l'Union pour le Florin Gugulica sextet",
    image: "https://res.cloudinary.com/dpgfensnv/image/upload/vallespir-florin-1.jpg",
    description: "Florin Gugulica, clarinettiste d'une exceptionnelle virtuosité, nous embarque dans son univers musical aux horizons multiples."
  },
  {
    id: 2,
    journal: "Vallespir",
    date: "2024", 
    titre: "À l'Union, ce fut un exceptionnel concert du Florin Gugulica sextet",
    image: "https://res.cloudinary.com/dpgfensnv/image/upload/vallespir-florin-2.jpg",
    description: "Une soirée jazz mémorable avec le sextet de Florin Gugulica dans un voyage musical diversifié."
  },
  {
    id: 3,
    journal: "Local",
    date: "2024",
    titre: "Les Chapitres ont tant aimé Saint-Germain des prés !",
    image: "https://res.cloudinary.com/dpgfensnv/image/upload/arles-chapitres.jpg", 
    description: "Jazz à Arles-sur-Tech avec Les Chapitres dans une ambiance conviviale et festive."
  }
]

  // Tri des coupures du plus récent au plus ancien.
  // Les dates sont en français et de précision variable (« 23 juillet 2026 »,
  // « Mai 2025 », « 2024 »). On construit une clé numérique aaaammjj ; quand le
  // jour ou le mois manque, on retombe sur 00, ce qui place l'article en fin
  // d'année sans casser l'ordre entre années.
  const MOIS: Record<string, number> = {
    janvier: 1, février: 2, fevrier: 2, mars: 3, avril: 4, mai: 5, juin: 6,
    juillet: 7, août: 8, aout: 8, septembre: 9, octobre: 10, novembre: 11, décembre: 12, decembre: 12,
  }
  const cleDate = (d: string): number => {
    const t = d.toLowerCase()
    const annee = t.match(/(\d{4})/)?.[1]
    if (!annee) return 0
    const jour = t.match(/\b(\d{1,2})\b/)?.[1]
    const moisNom = Object.keys(MOIS).find((m) => t.includes(m))
    const mois = moisNom ? MOIS[moisNom] : 0
    return Number(annee) * 10000 + mois * 100 + (jour ? Number(jour) : 0)
  }
  // On ne garde que les articles dont l'année figure dans ANNEES_AFFICHEES.
  const anneeDe = (d: string): number => {
    const m = d.toLowerCase().match(/(\d{4})/)
    return m ? Number(m[1]) : 0
  }
  const coupuresTriees = [...coupuresPresse]
    .filter((a) => ANNEES_AFFICHEES.includes(anneeDe(a.date)))
    .sort((a, b) => cleDate(b.date) - cleDate(a.date))

  // Regroupement par année, pour afficher une revue de presse distincte par édition.
  const anneesPresse = ANNEES_AFFICHEES.filter((an) =>
    coupuresTriees.some((a) => anneeDe(a.date) === an)
  )
  const articlesParAnnee = (an: number) =>
    coupuresTriees.filter((a) => anneeDe(a.date) === an)

  const citations = [
    {
      texte: "Un trésor de la musique brésilienne conçu en France",
      source: "Télérama",
      artiste: "Manu Le Prince"
    },
    {
      texte: "Une chanteuse pas comme les autres",
      source: "Jazz Magazine", 
      artiste: "Charlotte Planchou"
    },
    {
      texte: "Le plus voyageur des pianistes de jazz",
      source: "Télérama",
      artiste: "Jacky Terrasson"
    },
    {
      texte: "Un sens du rythme stupéfiant, une justesse infaillible",
      source: "Jazz Magazine",
      artiste: "Camille Bertault"
    }
  ]

  return (
    <div className="min-h-screen">
        <title>Dossier de Presse - Jazz en Tech 2025</title>
      {/* Hero Section */}
      <section className="text-white pt-36 pb-8 sm:pt-40 sm:pb-12 md:pt-44 md:pb-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-white">
            Dossier de Presse
          </h1>
          <p className="text-base sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed mb-6" style={{ color: '#f7f3e9' }}>
            Découvrez la couverture médiatique de Jazz en Tech - 10ème édition
          </p>
          
          {/* Bouton téléchargement PDF principal */}
          <a 
            href="https://res.cloudinary.com/dpgfensnv/image/upload/DP_2026.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-6 md:px-8 py-3 md:py-4 rounded-lg font-bold transition-all duration-300 transform hover:scale-105 shadow-xl text-sm md:text-base"
            style={{ backgroundColor: '#d4af37', color: '#f7f3e9' }}
          >
            <Download className="w-5 h-5 mr-2" />
            Télécharger le dossier complet (PDF)
          </a>
          
          <div className="flex items-center justify-center mt-6">
            <div className="flex items-center space-x-2 bg-opacity-10 rounded-full px-4 py-2">
              <Newspaper className="w-5 h-5" style={{ color: '#d4af37' }} />
              <span className="text-sm font-medium" style={{ color: '#f7f3e9' }}>Relations Presse</span>
            </div>
          </div>
        </div>
      </section>
  
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-6xl mx-auto">
  
          {/* Informations clés */}
          {/* Bandeau chiffres-clés — masqué : contenu de l'édition précédente (10e).
              Pour le réafficher avec les chiffres 2026, retirer le "false &&". */}
          {false && (
          <section className="mb-8 md:mb-12">
            <div className="grid md:grid-cols-3 gap-4 md:gap-6">
              <div 
                className="text-center p-4 md:p-6 rounded-xl"
                style={{ backgroundColor: 'rgba(26, 26, 26, 0.6)', border: '1px solid rgba(212, 175, 55, 0.3)' }}
              >
                <Calendar className="w-8 h-8 mx-auto mb-3" style={{ color: '#f7f3e9' }} />
                <h2 className="font-bold text-sm md:text-base mb-2" style={{ color: '#f7f3e9' }}>10ème édition</h2>
                <p className="text-xs md:text-sm text-stone-300">27-28 juillet & 7-8-9 août 2025</p>
              </div>
              
              <div 
                className="text-center p-4 md:p-6 rounded-xl"
                style={{ backgroundColor: 'rgba(26, 26, 26, 0.6)', border: '1px solid rgba(212, 175, 55, 0.3)' }}
              >
                <Users className="w-8 h-8 mx-auto mb-3" style={{ color: '#f7f3e9' }} />
                <h3 className="font-bold text-sm md:text-base mb-2" style={{ color: '#f7f3e9' }}>5 concerts</h3>
                <p className="text-xs md:text-sm text-stone-300">Artistes internationaux</p>
              </div>
              
              <div 
                className="text-center p-4 md:p-6 rounded-xl"
                style={{ backgroundColor: 'rgba(26, 26, 26, 0.6)', border: '1px solid rgba(212, 175, 55, 0.3)' }}
              >
                <Award className="w-8 h-8 mx-auto mb-3" style={{ color: '#f7f3e9' }} />
                <h3 className="font-bold text-sm md:text-base mb-2" style={{ color: '#f7f3e9' }}>2 lieux magiques</h3>
                <p className="text-xs md:text-sm text-stone-300">Saint-Génis & Céret</p>
              </div>
            </div>
          </section>
          )}
  
          {/* Citations presse — masqué : citations d'artistes de l'édition précédente.
              Pour le réafficher avec les citations 2026, retirer le "false &&". */}
          {false && (
          <section className="mb-8 md:mb-12">
            <div className="flex items-center mb-6">
              <Quote className="w-6 h-6 mr-3" style={{ color: '#f7f3e9' }} />
              <h2 className="text-xl md:text-2xl font-bold" style={{ color: '#f7f3e9' }}>Ce qu'en dit la presse</h2>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {citations.map((citation, index) => (
                <div 
                  key={index}
                  className="p-4 md:p-6 rounded-xl border-l-4"
                  style={{ 
                    backgroundColor: 'rgba(26, 26, 26, 0.6)',
                    borderColor: '#d4af37'
                  }}
                >
                  <Quote className="w-5 h-5 mb-3" style={{ color: '#d4af37' }} />
                  <p className="text-xs md:text-sm italic mb-3" style={{ color: '#f7f3e9' }}>
                    « {citation.texte} »
                  </p>
                  <div className="text-xs">
                    <p className="font-semibold" style={{ color: '#f7f3e9' }}>{citation.source}</p>
                    <p className="text-stone-300">{citation.artiste}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
          )}
  
          {/* Revue de presse — une section distincte par édition (année) */}
          <section className="mb-8 md:mb-12">
            <div className="flex items-center mb-6">
              <ImageIcon className="w-6 h-6 mr-3" style={{ color: '#f7f3e9' }} />
              <h2 className="text-xl md:text-2xl font-bold" style={{ color: '#f7f3e9' }}>Revue de presse</h2>
            </div>

            {anneesPresse.map((annee) => (
              <div key={annee} className="mb-10 md:mb-14">
                {/* Titre de l'édition */}
                <h3
                  className="text-lg md:text-xl font-bold mb-5 pb-2"
                  style={{ color: '#d4af37', borderBottom: '1px solid rgba(212, 175, 55, 0.3)' }}
                >
                  Édition {annee}
                </h3>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                  {articlesParAnnee(annee).map((article) => {
                    // Les articles PDF ne s'affichent pas dans <Image>. Cloudinary
                    // génère l'aperçu de la première page en remplaçant .pdf par .jpg.
                    const isPdf = article.image.toLowerCase().endsWith('.pdf')
                    const vignette = isPdf
                      ? article.image.replace('/upload/', '/upload/pg_1,f_jpg,q_auto/').replace(/\.pdf$/i, '.jpg')
                      : article.image
                    return (
                    <div key={article.id} className="rounded-xl p-4 md:p-6 transition-shadow" style={{ backgroundColor: 'rgba(26, 26, 26, 0.6)', border: '1px solid rgba(212, 175, 55, 0.2)' }}>
                      <div className="relative mb-4 rounded-lg overflow-hidden" style={{ height: '250px' }}>
                        <Image 
                          src={vignette}
                          alt={article.titre}
                          fill
                          className="object-contain"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                      </div>
                      
                      <div className="mb-3">
                        <span 
                          className="inline-block px-2 py-1 rounded text-xs font-medium"
                          style={{ backgroundColor: 'rgba(26, 26, 26, 0.5)', border: '1px solid rgba(212, 175, 55, 0.2)', color: '#f7f3e9' }}
                        >
                          {article.journal}
                        </span>
                        <span className="text-xs text-stone-300 ml-2">{article.date}</span>
                      </div>
                      
                      <h3 className="font-bold text-sm md:text-base mb-2 line-clamp-2" style={{ color: '#f7f3e9' }}>
                        {article.titre}
                      </h3>
                      <p className="text-xs md:text-sm text-stone-300 mb-4 line-clamp-3">
                        {article.description}
                      </p>
                      
                      <a 
                        href={article.image}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs md:text-sm font-medium hover:underline flex items-center"
                        style={{ color: '#f7f3e9' }}
                      >
                        <ExternalLink className="w-4 h-4 mr-1" />
                        Voir en grand
                      </a>
                    </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </section>
  
          {/* Contact presse */}
          <section 
            className="p-6 md:p-8 rounded-xl"
            style={{ backgroundColor: 'rgba(26, 26, 26, 0.6)', border: '1px solid rgba(212, 175, 55, 0.3)' }}
          >
            <h3 className="text-lg md:text-xl font-bold mb-6 text-center" style={{ color: '#f7f3e9' }}>
              Contact Relations Presse
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
              <div className="text-center">
                <div 
                  className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3"
                  style={{ backgroundColor: 'rgba(26, 26, 26, 0.5)', border: '1px solid rgba(212, 175, 55, 0.2)' }}
                >
                  <Users className="w-6 h-6" style={{ color: '#f7f3e9' }} />
                </div>
                <p className="font-semibold text-sm md:text-base mb-1" style={{ color: '#f7f3e9' }}>Alain Brunet</p>
                <p className="text-xs md:text-sm text-stone-300 mb-3">Président de Jazz en Tech</p>
                <a 
                  href="mailto:contactjazzentech@gmail.com" 
                  className="inline-flex items-center text-xs md:text-sm hover:underline"
                  style={{ color: '#f7f3e9' }}
                >
                  <Mail className="w-4 h-4 mr-1" />
                  contactjazzentech@gmail.com
                </a>
              </div>
              
              <div className="text-center">
                <div 
                  className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3"
                  style={{ backgroundColor: 'rgba(26, 26, 26, 0.5)', border: '1px solid rgba(212, 175, 55, 0.2)' }}
                >
                  <Phone className="w-6 h-6" style={{ color: '#f7f3e9' }} />
                </div>
                <p className="font-semibold text-sm md:text-base mb-1" style={{ color: '#f7f3e9' }}>Téléphone</p>
                <p className="text-xs md:text-sm text-stone-300 mb-3">Contact direct</p>
                <a 
                  href="tel:0608758767"
                  className="text-sm md:text-base font-medium"
                  style={{ color: '#f7f3e9' }}
                >
                  06 08 75 87 67
                </a>
              </div>
            </div>
            
            <div className="text-center mt-6">
              <a 
                href="https://res.cloudinary.com/dpgfensnv/image/upload/DP_2026.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 md:px-6 py-2 md:py-3 rounded-lg font-semibold transition-all duration-300 hover:opacity-90 text-sm md:text-base"
                style={{ backgroundColor: '#d4af37', color: '#f7f3e9' }}
              >
                <Download className="w-4 h-4 mr-2" />
                Dossier complet (PDF)
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  ) 
}