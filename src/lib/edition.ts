// PATH: src/lib/edition.ts
// Informations de l'édition en cours, regroupées ici pour n'avoir qu'un seul
// fichier à modifier l'an prochain (dates, affiche, lieux).

// Nom du fichier de l'affiche dans Cloudinary (compte dpgfensnv).
// Le numéro après le « v » sert à contourner le cache : si l'image est remplacée
// sous le même nom, l'augmenter de 1 pour que le site affiche la nouvelle.
const AFFICHE = 'v1798455001/affiche_2027_pxel7r.png'
const CLOUDINARY = 'https://res.cloudinary.com/dpgfensnv/image/upload'

export const EDITION = {
  annee: '2027',
  numero: '12ème édition',
  affiche: `${CLOUDINARY}/c_limit,w_800,f_auto,q_auto/${AFFICHE}`,
  // Version paysage pour les partages (Facebook, WhatsApp…) : affiche entière, sans recadrage, marges de la couleur du fond.
  affichePartage: `${CLOUDINARY}/c_pad,b_auto:border,w_1200,h_630,f_jpg,q_auto/${AFFICHE}`,
  debut: '2027-07-24',
  fin: '2027-08-07',
  lieux: [
    { ville: 'Saint-Génis-des-Fontaines', dates: '24, 25 et 26 juillet 2027', lieu: 'Cloître' },
    { ville: 'Céret', dates: '3, 4, 5, 6 et 7 août 2027', lieu: 'Place de la République et arènes' },
  ],
}
