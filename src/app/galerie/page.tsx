// src/app/galerie/page.tsx
'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { Camera, X, ChevronLeft, ChevronRight, Filter } from 'lucide-react'
import Link from 'next/link'

// Fonction helper pour les transformations Cloudinary avec crop intelligent
const getCloudinaryUrl = (src: string, width = 600, height = 400) => {
  // Transforme l'URL pour ajouter le crop intelligent centré sur le sujet
  return src.replace(
    '/upload/',
    `/upload/c_fill,g_auto,w_${width},h_${height},q_auto,f_auto/`
  )
}

// URL originale pour la lightbox (haute qualité sans crop)
const getCloudinaryUrlFull = (src: string) => {
  return src.replace(
    '/upload/',
    '/upload/q_auto,f_auto/'
  )
}

// Données des photos complètes - AVEC URLs CLOUDINARY
const photos = [
    // ===== ÉDITION 2026 (photos d'une bénévole, libres de droits) =====
    { id: 2601, src: 'https://res.cloudinary.com/dpgfensnv/image/upload/v1786954099/Truffaz_2026_2.jpg', alt: 'Erik Truffaz en concert à Céret - Jazz en Tech 2026', category: 'artistes', artist: 'Erik Truffaz', year: 2026, caption: 'Erik Truffaz & Antonio Lizana' },
    { id: 2602, src: 'https://res.cloudinary.com/dpgfensnv/image/upload/v1786954100/Truffaz_2026_3.jpg', alt: 'Erik Truffaz sur scène - Jazz en Tech 2026', category: 'artistes', artist: 'Erik Truffaz', year: 2026, caption: 'Erik Truffaz & Antonio Lizana' },
    { id: 2603, src: 'https://res.cloudinary.com/dpgfensnv/image/upload/v1786954102/Truffaz_2026_4.jpg', alt: 'Erik Truffaz à la trompette - Jazz en Tech 2026', category: 'artistes', artist: 'Erik Truffaz', year: 2026, caption: 'Erik Truffaz & Antonio Lizana' },
    { id: 2604, src: 'https://res.cloudinary.com/dpgfensnv/image/upload/v1786954103/Truffaz_2026_5.jpg', alt: 'Erik Truffaz en performance - Jazz en Tech 2026', category: 'artistes', artist: 'Erik Truffaz', year: 2026, caption: 'Erik Truffaz & Antonio Lizana' },
    { id: 2605, src: 'https://res.cloudinary.com/dpgfensnv/image/upload/v1786954085/Ladyva_2026_1.jpg', alt: 'Ladyva au piano - Jazz en Tech 2026', category: 'artistes', artist: 'Ladyva', year: 2026, caption: 'Ladyva & Barcelona Big Blues Band' },
    { id: 2606, src: 'https://res.cloudinary.com/dpgfensnv/image/upload/v1786954086/Ladyva_2026_2.jpg', alt: 'Ladyva en concert - Jazz en Tech 2026', category: 'artistes', artist: 'Ladyva', year: 2026, caption: 'Ladyva & Barcelona Big Blues Band' },
    { id: 2607, src: 'https://res.cloudinary.com/dpgfensnv/image/upload/v1786954088/Ladyva_2026_3.jpg', alt: 'Ladyva au boogie-woogie - Jazz en Tech 2026', category: 'artistes', artist: 'Ladyva', year: 2026, caption: 'Ladyva & Barcelona Big Blues Band' },
    { id: 2608, src: 'https://res.cloudinary.com/dpgfensnv/image/upload/v1786954089/Ladyva_2026_4.jpg', alt: 'Ladyva sur scène - Jazz en Tech 2026', category: 'artistes', artist: 'Ladyva', year: 2026, caption: 'Ladyva & Barcelona Big Blues Band' },
    { id: 2609, src: 'https://res.cloudinary.com/dpgfensnv/image/upload/v1786954091/Ladyva_2026_5.jpg', alt: 'Ladyva en performance - Jazz en Tech 2026', category: 'artistes', artist: 'Ladyva', year: 2026, caption: 'Ladyva & Barcelona Big Blues Band' },
    { id: 2610, src: 'https://res.cloudinary.com/dpgfensnv/image/upload/v1786954071/Dal_Sasso_2026_1.jpg', alt: 'Dal Sasso Big Band - Jazz en Tech 2026', category: 'artistes', artist: 'Dal Sasso Big Band', year: 2026, caption: 'Dal Sasso Big Band - Africa Brass' },
    { id: 2611, src: 'https://res.cloudinary.com/dpgfensnv/image/upload/v1786954072/Dal_Sasso_2026_2.jpg', alt: 'Dal Sasso Big Band en concert - Jazz en Tech 2026', category: 'artistes', artist: 'Dal Sasso Big Band', year: 2026, caption: 'Dal Sasso Big Band - Africa Brass' },
    { id: 2612, src: 'https://res.cloudinary.com/dpgfensnv/image/upload/v1786954074/Dal_Sasso_2026_3.jpg', alt: 'Dal Sasso Big Band sur scène - Jazz en Tech 2026', category: 'artistes', artist: 'Dal Sasso Big Band', year: 2026, caption: 'Dal Sasso Big Band - Africa Brass' },
    { id: 2613, src: 'https://res.cloudinary.com/dpgfensnv/image/upload/v1786954075/Dal_Sasso_2026_4.jpg', alt: 'Dal Sasso Big Band en performance - Jazz en Tech 2026', category: 'artistes', artist: 'Dal Sasso Big Band', year: 2026, caption: 'Dal Sasso Big Band - Africa Brass' },
    { id: 2614, src: 'https://res.cloudinary.com/dpgfensnv/image/upload/v1786954077/Dal_Sasso_2026_5.jpg', alt: 'Dal Sasso Big Band - Jazz en Tech 2026', category: 'artistes', artist: 'Dal Sasso Big Band', year: 2026, caption: 'Dal Sasso Big Band - Africa Brass' },
    { id: 2615, src: 'https://res.cloudinary.com/dpgfensnv/image/upload/v1786954057/akpe_2026_1.jpg', alt: 'Akpé Motion en concert - Jazz en Tech 2026', category: 'artistes', artist: 'Akpé Motion', year: 2026, caption: 'Akpé Motion featuring Karla Harris' },
    { id: 2616, src: 'https://res.cloudinary.com/dpgfensnv/image/upload/v1786954058/akpe_2026_2.jpg', alt: 'Akpé Motion sur scène - Jazz en Tech 2026', category: 'artistes', artist: 'Akpé Motion', year: 2026, caption: 'Akpé Motion featuring Karla Harris' },
    { id: 2617, src: 'https://res.cloudinary.com/dpgfensnv/image/upload/v1786954060/akpe_2026_3.jpg', alt: 'Akpé Motion en performance - Jazz en Tech 2026', category: 'artistes', artist: 'Akpé Motion', year: 2026, caption: 'Akpé Motion featuring Karla Harris' },
    { id: 2618, src: 'https://res.cloudinary.com/dpgfensnv/image/upload/v1786954056/akpe_2026__4.jpg', alt: 'Akpé Motion - Jazz en Tech 2026', category: 'artistes', artist: 'Akpé Motion', year: 2026, caption: 'Akpé Motion featuring Karla Harris' },
    { id: 2619, src: 'https://res.cloudinary.com/dpgfensnv/image/upload/v1786954061/akpe_2026_5.jpg', alt: 'Akpé Motion en concert - Jazz en Tech 2026', category: 'artistes', artist: 'Akpé Motion', year: 2026, caption: 'Akpé Motion featuring Karla Harris' },
    { id: 2620, src: 'https://res.cloudinary.com/dpgfensnv/image/upload/v1786954063/akpe_2026_6.jpg', alt: 'Akpé Motion sur scène - Jazz en Tech 2026', category: 'artistes', artist: 'Akpé Motion', year: 2026, caption: 'Akpé Motion featuring Karla Harris' },
    { id: 2621, src: 'https://res.cloudinary.com/dpgfensnv/image/upload/v1786954063/Cecil_L_Recchia_2026_1.jpg', alt: 'Cécil L. Recchia en concert - Jazz en Tech 2026', category: 'artistes', artist: 'Cécil L. Recchia', year: 2026, caption: 'Cécil L. Recchia Quintet' },
    { id: 2622, src: 'https://res.cloudinary.com/dpgfensnv/image/upload/v1786954066/Cecil_L_Recchia_2026_2.jpg', alt: 'Cécil L. Recchia sur scène - Jazz en Tech 2026', category: 'artistes', artist: 'Cécil L. Recchia', year: 2026, caption: 'Cécil L. Recchia Quintet' },
    { id: 2623, src: 'https://res.cloudinary.com/dpgfensnv/image/upload/v1786954082/Knobil_2026_1.jpg', alt: 'Louise Knobil en concert - Jazz en Tech 2026', category: 'artistes', artist: 'Knobil Trio', year: 2026, caption: 'Trio de Louise Knobil' },
    { id: 2624, src: 'https://res.cloudinary.com/dpgfensnv/image/upload/v1786954083/Knobil_2026_2.jpg', alt: 'Louise Knobil à la contrebasse - Jazz en Tech 2026', category: 'artistes', artist: 'Knobil Trio', year: 2026, caption: 'Trio de Louise Knobil' },
    { id: 2625, src: 'https://res.cloudinary.com/dpgfensnv/image/upload/v1786954092/Lisa_Jazz_trio_2026_1.jpg', alt: 'Lisa Jazz Trio en concert - Jazz en Tech 2026', category: 'artistes', artist: 'Lisa Jazz Trio', year: 2026, caption: 'Lisa Jazz Trio' },
    { id: 2626, src: 'https://res.cloudinary.com/dpgfensnv/image/upload/v1786954094/Lisa_jazz_trio_2026_2.jpg', alt: 'Lisa Jazz Trio sur scène - Jazz en Tech 2026', category: 'artistes', artist: 'Lisa Jazz Trio', year: 2026, caption: 'Lisa Jazz Trio' },
    { id: 2627, src: 'https://res.cloudinary.com/dpgfensnv/image/upload/v1786954068/Cloitre_2026.jpg', alt: 'Le cloître de Saint-Génis-des-Fontaines - Jazz en Tech 2026', category: 'lieux', artist: '', year: 2026, caption: 'Cloître de Saint-Génis-des-Fontaines' },
    { id: 2628, src: 'https://res.cloudinary.com/dpgfensnv/image/upload/v1786954078/Harmonie_Ceret_2026.jpg', alt: 'Harmonie de Céret - Jazz en Tech 2026', category: 'ambiance', artist: '', year: 2026, caption: 'Harmonie de Céret' },
    { id: 2629, src: 'https://res.cloudinary.com/dpgfensnv/image/upload/v1786954080/Intervention_Musee_2026.jpg', alt: 'Intervention au musée - Jazz en Tech 2026', category: 'ambiance', artist: '', year: 2026, caption: 'Intervention au musée' },
    { id: 2630, src: 'https://res.cloudinary.com/dpgfensnv/image/upload/v1786954095/Public_2026.jpg', alt: 'Le public du festival - Jazz en Tech 2026', category: 'ambiance', artist: '', year: 2026, caption: 'Le public de Jazz en Tech' },

    // ===== ÉDITION 2025 (© Jacques Martinez) =====
    // Charlotte Planchou (6 photos)
    {
      id: 1,
      src: 'https://res.cloudinary.com/dpgfensnv/image/upload/2025_C%C3%A9ret_Charlotte_Planchou_01___Jacques_Martinez.jpg',
      alt: 'Charlotte Planchou en concert à Céret - Jazz en Tech 2025',
      category: 'artistes',
      artist: 'Charlotte Planchou',
      year: 2025,
      caption: 'Charlotte Planchou - Quartet en concert'
    },
    {
      id: 2,
      src: 'https://res.cloudinary.com/dpgfensnv/image/upload/2025_C%C3%A9ret_Charlotte_Planchou_03___Jacques_Martinez.jpg',
      alt: 'Charlotte Planchou sur scène avec sa formation',
      category: 'artistes',
      artist: 'Charlotte Planchou',
      year: 2025,
      caption: 'Charlotte Planchou - Performance scénique'
    },
    {
      id: 3,
      src: 'https://res.cloudinary.com/dpgfensnv/image/upload/2025_C%C3%A9ret_Charlotte_Planchou_04___Jacques_Martinez.jpg',
      alt: 'Charlotte Planchou - Moment musical intense',
      category: 'artistes',
      artist: 'Charlotte Planchou',
      year: 2025,
      caption: 'Charlotte Planchou - Expression musicale'
    },
    {
      id: 4,
      src: 'https://res.cloudinary.com/dpgfensnv/image/upload/2025_C%C3%A9ret_Charlotte_Planchou_08___Jacques_Martinez.jpg',
      alt: 'Charlotte Planchou et ses musiciens - Salut final',
      category: 'ambiance',
      artist: 'Charlotte Planchou',
      year: 2025,
      caption: 'Salut final de Charlotte Planchou et sa formation'
    },
    {
      id: 5,
      src: 'https://res.cloudinary.com/dpgfensnv/image/upload/2025_C%C3%A9ret_Charlotte_Planchou_10___Jacques_Martinez.jpg',
      alt: 'Charlotte Planchou - Performance vocale',
      category: 'artistes',
      artist: 'Charlotte Planchou',
      year: 2025,
      caption: 'Charlotte Planchou - Interprétation vocale'
    },
    {
      id: 6,
      src: 'https://res.cloudinary.com/dpgfensnv/image/upload/2025_C%C3%A9ret_Charlotte_Planchou_13___Jacques_Martinez.jpg',
      alt: 'Charlotte Planchou - Energie sur scène',
      category: 'artistes',
      artist: 'Charlotte Planchou',
      year: 2025,
      caption: 'Charlotte Planchou - Énergie communicative'
    },
  
    // Jacky Terrasson et Camille Bertault (8 photos)
    {
      id: 7,
      src: 'https://res.cloudinary.com/dpgfensnv/image/upload/2025_C%C3%A9ret_Concert_Jacky_Terrasson_01_Jacques_Martinez.jpg',
      alt: 'Jacky Terrasson et Camille Bertault - Moment de complicité',
      category: 'artistes',
      artist: 'Jacky Terrasson',
      year: 2025,
      caption: 'Jacky Terrasson et Camille Bertault - Duo exceptionnel'
    },
    {
      id: 8,
      src: 'https://res.cloudinary.com/dpgfensnv/image/upload/2025_C%C3%A9ret_Concert_Jacky_Terrasson_03___Jacques_Martinez.jpg',
      alt: 'Jacky Terrasson au piano - Concentration musicale',
      category: 'artistes',
      artist: 'Jacky Terrasson',
      year: 2025,
      caption: 'Jacky Terrasson - Trio "Moving On"'
    },
    {
      id: 9,
      src: 'https://res.cloudinary.com/dpgfensnv/image/upload/2025_C%C3%A9ret_Concert_Jacky_Terrasson_Camille_Bertault_02___Jacques_Martinez.jpg',
      alt: 'Camille Bertault en performance vocale',
      category: 'artistes',
      artist: 'Jacky Terrasson',
      year: 2025,
      caption: 'Camille Bertault - Virtuosité vocale'
    },
    {
      id: 10,
      src: 'https://res.cloudinary.com/dpgfensnv/image/upload/2025_C%C3%A9ret_Concert_Jacky_Terrasson_05___Jacques_Martinez.jpg',
      alt: 'Jacky Terrasson - Passion au piano',
      category: 'artistes',
      artist: 'Jacky Terrasson',
      year: 2025,
      caption: 'Jacky Terrasson - Intensité pianistique'
    },
    {
      id: 11,
      src: 'https://res.cloudinary.com/dpgfensnv/image/upload/2025_C%C3%A9ret_Concert_Jacky_Terrasson_08___Jacques_Martinez.jpg',
      alt: 'Jacky Terrasson Trio - Vue de la scène',
      category: 'lieux',
      artist: 'Jacky Terrasson',
      year: 2025,
      caption: 'Vue de la scène Place de la République'
    },
    {
      id: 12,
      src: 'https://res.cloudinary.com/dpgfensnv/image/upload/2025_C%C3%A9ret_Concert_Jacky_Terrasson_09___Jacques_Martinez.jpg',
      alt: 'Jacky Terrasson - Présentation du concert',
      category: 'ambiance',
      artist: 'Jacky Terrasson',
      year: 2025,
      caption: 'Présentation avant le concert'
    },
    {
      id: 13,
      src: 'https://res.cloudinary.com/dpgfensnv/image/upload/2025_C%C3%A9ret_Concert_Jacky_Terrasson_Camille_Bertault_07___Jacques_Martinez.jpg',
      alt: 'Camille Bertault - Performance scénique',
      category: 'artistes',
      artist: 'Jacky Terrasson',
      year: 2025,
      caption: 'Camille Bertault - Élégance sur scène'
    },
    {
      id: 14,
      src: 'https://res.cloudinary.com/dpgfensnv/image/upload/2025_C%C3%A9ret_Concert_Jacky_Terrasson_Camille_Bertault_03___Jacques_Martinez.jpg',
      alt: 'Camille Bertault - Expression artistique',
      category: 'artistes',
      artist: 'Jacky Terrasson',
      year: 2025,
      caption: 'Camille Bertault - Expression unique'
    },
  
    // Florin Gugulica Sextet (6 photos)
    {
      id: 15,
      src: 'https://res.cloudinary.com/dpgfensnv/image/upload/2025_St_G%C3%A9nis_des_Fontaines_Florin_Guguliaca_Sextet__00___Jacques_Martinez.jpg',
      alt: 'Florin Gugulica Sextet dans le cloître de Saint-Génis',
      category: 'lieux',
      artist: 'Florin Gugulica',
      year: 2025,
      caption: 'Florin Gugulica Sextet - Cloître de Saint-Génis'
    },
    {
      id: 16,
      src: 'https://res.cloudinary.com/dpgfensnv/image/upload/2025_St_G%C3%A9nis_des_Fontaines_Florin_Guguliaca_Sextet__03___Jacques_Martinez.jpg',
      alt: 'Florin Gugulica Sextet - Ambiance intimiste',
      category: 'artistes',
      artist: 'Florin Gugulica',
      year: 2025,
      caption: 'Florin Gugulica Sextet - Formation complète'
    },
    {
      id: 17,
      src: 'https://res.cloudinary.com/dpgfensnv/image/upload/2025_St_G%C3%A9nis_des_Fontaines_Florin_Guguliaca_Sextet__12___Jacques_Martinez.jpg',
      alt: 'Florin Gugulica Sextet - Éclairage magique',
      category: 'ambiance',
      artist: 'Florin Gugulica',
      year: 2025,
      caption: 'Atmosphère magique du cloître'
    },
    {
      id: 18,
      src: 'https://res.cloudinary.com/dpgfensnv/image/upload/2025_St_G%C3%A9nis_des_Fontaines_Florin_Guguliaca_Sextet__14___Jacques_Martinez.jpg',
      alt: 'Florin Gugulica Sextet - Moment musical',
      category: 'artistes',
      artist: 'Florin Gugulica',
      year: 2025,
      caption: 'Florin Gugulica Sextet - Concentration musicale'
    },
    {
      id: 19,
      src: 'https://res.cloudinary.com/dpgfensnv/image/upload/2025_St_G%C3%A9nis_des_Fontaines_Florin_Guguliaca_Sextet__17___Jacques_Martinez.jpg',
      alt: 'Florin Gugulica Sextet - Architecture historique',
      category: 'lieux',
      artist: 'Florin Gugulica',
      year: 2025,
      caption: 'Jazz et patrimoine historique'
    },
    {
      id: 20,
      src: 'https://res.cloudinary.com/dpgfensnv/image/upload/2025_St_G%C3%A9nis_des_Fontaines_Florin_Guguliaca_Sextet__18___Jacques_Martinez.jpg',
      alt: 'Florin Gugulica Sextet - Salut des musiciens',
      category: 'ambiance',
      artist: 'Florin Gugulica',
      year: 2025,
      caption: 'Salut final sous les applaudissements'
    },
    {
      id: 21,
      src: 'https://res.cloudinary.com/dpgfensnv/image/upload/2025_St_G%C3%A9nis_des_Fontaines_Florin_Guguliaca_Sextet__20___Jacques_Martinez.jpg',
      alt: 'Florin Gugulica Sextet - Performance collective',
      category: 'artistes',
      artist: 'Florin Gugulica',
      year: 2025,
      caption: 'Florin Gugulica Sextet - Harmonie collective'
    },
  
    // Stefano Di Battista (6 photos)
    {
      id: 22,
      src: 'https://res.cloudinary.com/dpgfensnv/image/upload/2025_C%C3%A9ret_St%C3%A9fano_Di_Battista__03___Jacques_Martinez.jpg',
      alt: 'Stefano Di Battista au saxophone - La Dolce Vita',
      category: 'artistes',
      artist: 'Stefano Di Battista',
      year: 2025,
      caption: 'Stefano Di Battista - "La Dolce Vita"'
    },
    {
      id: 23,
      src: 'https://res.cloudinary.com/dpgfensnv/image/upload/2025_C%C3%A9ret_St%C3%A9fano_Di_Battista__04___Jacques_Martinez.jpg',
      alt: 'Stefano Di Battista - Performance passionate',
      category: 'artistes',
      artist: 'Stefano Di Battista',
      year: 2025,
      caption: 'Stefano Di Battista - Passion italienne'
    },
    {
      id: 24,
      src: 'https://res.cloudinary.com/dpgfensnv/image/upload/2025_C%C3%A9ret_St%C3%A9fano_Di_Battista__05___Jacques_Martinez.jpg',
      alt: 'Stefano Di Battista - Virtuosité au saxophone',
      category: 'artistes',
      artist: 'Stefano Di Battista',
      year: 2025,
      caption: 'Stefano Di Battista - Virtuosité italienne'
    },
    {
      id: 25,
      src: 'https://res.cloudinary.com/dpgfensnv/image/upload/2025_C%C3%A9ret_St%C3%A9fano_Di_Battista__06___Jacques_Martinez.jpg',
      alt: 'Stefano Di Battista - Complicité musicale',
      category: 'ambiance',
      artist: 'Stefano Di Battista',
      year: 2025,
      caption: 'Complicité entre les musiciens'
    },
    {
      id: 26,
      src: 'https://res.cloudinary.com/dpgfensnv/image/upload/2025_C%C3%A9ret_St%C3%A9fano_Di_Battista__18___Jacques_Martinez.jpg',
      alt: 'Stefano Di Battista - Jazz italien à Céret',
      category: 'artistes',
      artist: 'Stefano Di Battista',
      year: 2025,
      caption: 'Stefano Di Battista - Jazz italien à Céret'
    },
    {
      id: 27,
      src: 'https://res.cloudinary.com/dpgfensnv/image/upload/2025_C%C3%A9ret_St%C3%A9fano_Di_Battista__20___Jacques_Martinez.jpg',
      alt: 'Stefano Di Battista - Place de la République',
      category: 'lieux',
      artist: 'Stefano Di Battista',
      year: 2025,
      caption: 'Place de la République sous les étoiles'
    }
  ]

const categories = [
  { key: 'all', label: 'Toutes les photos', count: photos.length },
  { key: 'artistes', label: 'Artistes', count: photos.filter(p => p.category === 'artistes').length },
  { key: 'ambiance', label: 'Ambiance', count: photos.filter(p => p.category === 'ambiance').length },
  { key: 'lieux', label: 'Lieux', count: photos.filter(p => p.category === 'lieux').length }
]

export default function Galerie() {
  // Les archives restent masquées tant que le visiteur ne les demande pas.
  const [showArchives, setShowArchives] = useState(false)
  const [selectedYear, setSelectedYear] = useState(2026)
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedArtist, setSelectedArtist] = useState('all')
  const [lightboxImage, setLightboxImage] = useState<typeof photos[0] | null>(null)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  // Années disponibles, de la plus récente à la plus ancienne.
  const years = [...new Set(photos.map(p => p.year))].sort((a, b) => b - a)

  const filteredPhotos = photos.filter(photo => {
    const yearMatch = photo.year === selectedYear
    const categoryMatch = selectedCategory === 'all' || photo.category === selectedCategory
    const artistMatch = selectedArtist === 'all' || photo.artist === selectedArtist
    return yearMatch && categoryMatch && artistMatch
  })

  // Réinitialise le filtre artiste quand on change d'année (les artistes diffèrent).
  const artistsForYear = ['all', ...Array.from(new Set(photos.filter(p => p.year === selectedYear && p.artist).map(p => p.artist)))]

  const openLightbox = (photo: typeof photos[0], index: number) => {
    setLightboxImage(photo)
    setCurrentImageIndex(index)
  }

  const closeLightbox = () => {
    setLightboxImage(null)
  }

  const nextImage = () => {
    const nextIndex = (currentImageIndex + 1) % filteredPhotos.length
    setLightboxImage(filteredPhotos[nextIndex])
    setCurrentImageIndex(nextIndex)
  }

  const prevImage = () => {
    const prevIndex = currentImageIndex === 0 ? filteredPhotos.length - 1 : currentImageIndex - 1
    setLightboxImage(filteredPhotos[prevIndex])
    setCurrentImageIndex(prevIndex)
  }

  // Gestion des touches clavier
  React.useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (!lightboxImage) return
      if (e.key === 'ArrowRight') nextImage()
      if (e.key === 'ArrowLeft') prevImage()
      if (e.key === 'Escape') closeLightbox()
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [lightboxImage, currentImageIndex, filteredPhotos])

  if (!showArchives) {
    return (
      <div className="min-h-screen">
        <title>Galerie Photos - Jazz en Tech</title>
        <section className="text-white pt-36 pb-16 sm:pt-40 md:pt-44 md:pb-24">
          <div className="container mx-auto px-4 text-center">
            <Camera className="w-12 h-12 mx-auto mb-5" style={{ color: '#d4af37' }} aria-hidden="true" />
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-white">
              Galerie photos 2027
            </h1>
            <p className="text-base sm:text-lg max-w-2xl mx-auto mb-8" style={{ color: '#f7f3e9' }}>
              Les photos de la 12ème édition seront publiées pendant et après le festival.
            </p>
            <Link
              href="/programmation"
              className="inline-block px-6 md:px-8 py-3 md:py-4 rounded-xl font-bold text-base md:text-lg shadow-xl transition-all duration-300 transform hover:scale-105"
              style={{ backgroundColor: '#d4af37', color: '#1a1a1a' }}
            >
              Découvrir le programme 2027
            </Link>
            <div className="mt-10">
              <button
                type="button"
                onClick={() => { setShowArchives(true); window.scrollTo(0, 0) }}
                className="text-sm md:text-base font-medium underline underline-offset-4 hover:opacity-80"
                style={{ color: '#d4af37' }}
              >
                Voir les photos des éditions précédentes
              </button>
            </div>
          </div>
        </section>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <title>Galerie Photos - Jazz en Tech</title>
      
      {/* Hero Section */}
      <section className="text-white pt-36 pb-8 sm:pt-40 sm:pb-12 md:pt-44 md:pb-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-white">
            Les concerts de l'édition {selectedYear} en images
          </h1>
          <div className="max-w-4xl mx-auto">
            {selectedYear === 2026 ? (
              <p className="text-base sm:text-lg md:text-xl leading-relaxed mb-4" style={{ color: '#f7f3e9' }}>
                La 11e édition a rendu hommage aux centenaires de Miles Davis et John Coltrane,
                entre Saint-Génis-des-Fontaines et Céret. Retour en images sur ces soirées d'exception.
              </p>
            ) : (
              <p className="text-base sm:text-lg md:text-xl leading-relaxed mb-4" style={{ color: '#f7f3e9' }}>
                L'édition 2025, qui célébrait les dix ans du festival, a réuni chaque soir des artistes d'exception,
                qui ont fait de chaque soirée une fête. Musiciens de haut vol, chanteuses hors du commun et public conquis !
              </p>
            )}
            <p className="text-sm md:text-base mb-6" style={{ color: '#f7f3e9' }}>
              En voici quelques images.
            </p>
            <p className="text-sm font-medium text-white">
              {selectedYear === 2025
                ? <>Photographies : <strong>© Jacques Martinez</strong></>
                : <>Photographies réalisées par une bénévole du festival</>}
            </p>
          </div>

          {/* Sélecteur d'année */}
          <div className="flex items-center justify-center mt-8 gap-3">
            {years.map(y => (
              <button
                key={y}
                onClick={() => { setSelectedYear(y); setSelectedCategory('all'); setSelectedArtist('all') }}
                className="px-6 py-2.5 rounded-full text-sm font-bold transition-all"
                style={selectedYear === y
                  ? { backgroundColor: '#d4af37', color: '#722f37' }
                  : { backgroundColor: 'rgba(255,255,255,0.1)', color: '#f7f3e9', border: '1px solid rgba(212,175,55,0.4)' }}
              >
                Édition {y}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-center mt-6 space-x-4">
            <div className="flex items-center space-x-2 bg-white bg-opacity-10 rounded-full px-4 py-2">
              <Camera className="w-5 h-5 text-white" />
              <span className="text-sm font-medium" style={{ color: '#f7f3e9' }}>{filteredPhotos.length} photos</span>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-7xl mx-auto">
          
          {/* Filtres par catégorie */}
          <div className="mb-6 md:mb-8">
            <h2 className="text-xl md:text-2xl font-bold mb-6 text-center text-white">
              <Camera className="w-6 h-6 inline mr-3" />
              Parcourir la galerie
            </h2>
            
            <div className="space-y-4">
              {/* Filtres par catégorie */}
              <div>
                <h3 className="text-lg font-semibold mb-3 text-center text-white">
                  Par catégorie
                </h3>
                <div className="flex flex-wrap justify-center gap-2 md:gap-3">
                  {categories.map((category) => {
                    const count = category.key === 'all'
                      ? photos.filter(p => p.year === selectedYear).length
                      : photos.filter(p => p.year === selectedYear && p.category === category.key).length
                    if (count === 0 && category.key !== 'all') return null
                    return (
                    <button
                      key={category.key}
                      onClick={() => setSelectedCategory(category.key)}
                      className={`px-3 md:px-4 py-2 rounded-full font-semibold text-sm transition-all duration-300 transform hover:scale-105 ${
                        selectedCategory === category.key ? 'shadow-lg' : 'hover:shadow-md'
                      }`}
                      style={{
                        backgroundColor: selectedCategory === category.key ? '#722f37' : 'rgba(26, 26, 26, 0.5)',
                        color: selectedCategory === category.key ? '#f7f3e9' : '#f7f3e9'
                      }}
                    >
                      {category.label}
                      <span 
                        className="ml-2 px-2 py-1 rounded-full text-xs font-bold"
                        style={{
                          backgroundColor: selectedCategory === category.key ? '#d4af37' : 'rgba(212, 175, 55, 0.2)',
                          color: selectedCategory === category.key ? '#722f37' : '#d4af37'
                        }}
                      >
                        {count}
                      </span>
                    </button>
                    )
                  })}
                </div>
              </div>

              {/* Filtres par artiste */}
              <div>
                <h3 className="text-lg font-semibold mb-3 text-center text-white">
                  Par artiste
                </h3>
                <div className="flex flex-wrap justify-center gap-2 md:gap-3">
                  {artistsForYear.map((artistKey) => {
                    const label = artistKey === 'all' ? 'Tous les artistes' : artistKey
                    const count = artistKey === 'all'
                      ? photos.filter(p => p.year === selectedYear).length
                      : photos.filter(p => p.year === selectedYear && p.artist === artistKey).length
                    return (
                    <button
                      key={artistKey}
                      onClick={() => setSelectedArtist(artistKey)}
                      className={`px-3 md:px-4 py-2 rounded-full font-medium text-sm transition-all duration-300 transform hover:scale-105 ${
                        selectedArtist === artistKey ? 'shadow-lg' : 'hover:shadow-md'
                      }`}
                      style={{
                        backgroundColor: selectedArtist === artistKey ? '#d4af37' : 'rgba(26, 26, 26, 0.5)',
                        color: selectedArtist === artistKey ? '#722f37' : '#f7f3e9'
                      }}
                    >
                      {label}
                      <span 
                        className="ml-2 px-2 py-1 rounded-full text-xs font-bold"
                        style={{
                          backgroundColor: selectedArtist === artistKey ? '#722f37' : 'rgba(212, 175, 55, 0.2)',
                          color: selectedArtist === artistKey ? '#f7f3e9' : '#d4af37'
                        }}
                      >
                        {count}
                      </span>
                    </button>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Compteur de photos filtrées */}
          <div className="text-center mb-6">
            <p className="text-sm" style={{ color: '#b87333' }}>
              {filteredPhotos.length} photo{filteredPhotos.length > 1 ? 's' : ''} trouvée{filteredPhotos.length > 1 ? 's' : ''}
            </p>
          </div>

          {/* Grille de photos - Layout uniforme avec crop intelligent Cloudinary */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredPhotos.map((photo, index) => (
              <div
                key={photo.id}
                className="group cursor-pointer relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
                onClick={() => openLightbox(photo, index)}
              >
                <div className="relative h-64 w-full">
                  <Image
                    src={getCloudinaryUrl(photo.src, 600, 400)}
                    alt={photo.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                  />
                  
                  {/* Overlay au hover */}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="text-center p-4">
                      <Camera className="w-8 h-8 text-white mx-auto mb-2" />
                      <p className="text-white text-sm font-medium">Cliquer pour agrandir</p>
                    </div>
                  </div>

                  {/* Badge catégorie */}
                  <div 
                    className="absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-bold"
                    style={{
                      backgroundColor: photo.category === 'artistes' ? '#722f37' : 
                                     photo.category === 'ambiance' ? '#d4af37' : '#b87333',
                      color: photo.category === 'artistes' ? '#f7f3e9' : 
                            photo.category === 'ambiance' ? '#722f37' : '#f7f3e9'
                    }}
                  >
                    {photo.category.charAt(0).toUpperCase() + photo.category.slice(1)}
                  </div>

                  {/* Badge artiste */}
                  <div 
                    className="absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-medium"
                    style={{
                      backgroundColor: 'rgba(0,0,0,0.7)',
                      color: '#f7f3e9'
                    }}
                  >
                    {photo.artist}
                  </div>
                </div>

                {/* Légende */}
                <div className="p-4" style={{ backgroundColor: 'rgba(26, 26, 26, 0.7)' }}>
                  <p className="text-sm font-medium mb-1 h-10 overflow-hidden text-white">
                    {photo.caption}
                  </p>
                  <p className="text-xs" style={{ color: '#b87333' }}>
                    {photo.year === 2025 ? '© Jacques Martinez - 2025' : `Jazz en Tech - ${photo.year}`}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Message si aucune photo */}
          {filteredPhotos.length === 0 && (
            <div className="text-center py-12">
              <Camera className="w-16 h-16 mx-auto mb-4 opacity-50" style={{ color: '#d4af37' }} />
              <h3 className="text-xl font-bold mb-2 text-white">
                Aucune photo trouvée
              </h3>
              <p style={{ color: '#f7f3e9' }}>
                Aucune photo ne correspond à vos critères de filtrage
              </p>
            </div>
          )}

          {/* Bouton retour programmation */}
          <div className="text-center mt-12 md:mt-16">
            <Link
              href="/programmation"
              className="inline-block px-6 md:px-8 py-3 md:py-4 rounded-xl font-bold text-base md:text-lg shadow-xl transition-all duration-300 transform hover:scale-105"
              style={{
                backgroundColor: '#d4af37',
                color: '#1a1a1a'
              }}
            >
              Découvrir le programme 2027
            </Link>
          </div>
        </div>
      </div>

      {/* Lightbox Modal - Image complète haute qualité */}
      {lightboxImage && (
        <div className="fixed inset-0 bg-black bg-opacity-95 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-6xl max-h-full">
            
            {/* Bouton fermer */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black bg-opacity-50 text-white hover:bg-opacity-70 transition-all duration-200 flex items-center justify-center"
              style={{ backdropFilter: 'blur(10px)' }}
            >
              <X className="w-6 h-6" />
            </button>

            {/* Bouton précédent */}
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-black bg-opacity-50 text-white hover:bg-opacity-70 transition-all duration-200 flex items-center justify-center"
              style={{ backdropFilter: 'blur(10px)' }}
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Bouton suivant */}
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-black bg-opacity-50 text-white hover:bg-opacity-70 transition-all duration-200 flex items-center justify-center"
              style={{ backdropFilter: 'blur(10px)' }}
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Image principale - Version complète sans crop */}
            <div className="relative">
              <Image
                src={getCloudinaryUrlFull(lightboxImage.src)}
                alt={lightboxImage.alt}
                width={1200}
                height={800}
                className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
              />
              
              {/* Légende en bas */}
              <div 
                className="absolute bottom-0 left-0 right-0 p-4 md:p-6 rounded-b-lg"
                style={{ 
                  background: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent)',
                  backdropFilter: 'blur(10px)'
                }}
              >
                <p className="text-white text-sm md:text-base font-medium mb-1">
                  {lightboxImage.caption}
                </p>
                <p className="text-gray-300 text-xs md:text-sm">
                  © Jacques Martinez - {lightboxImage.year} • {lightboxImage.artist}
                </p>
              </div>

              {/* Compteur */}
              <div 
                className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-medium text-white"
                style={{ backgroundColor: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(10px)' }}
              >
                {currentImageIndex + 1} / {filteredPhotos.length}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}