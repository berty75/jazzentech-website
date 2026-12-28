// PATH: src/components/TitreSwing.tsx
'use client'

import { useEffect, useRef } from 'react'
import styles from './TitreSwing.module.css'

// Titre de l'accueil avec une portée musicale dorée qui ondule au-dessus.
// 1. La portée se dessine de gauche à droite et le titre se dévoile avec elle.
// 2. Elle continue d'onduler doucement, des notes la suivent et un reflet la parcourt.
// Le dessin s'arrête quand le titre n'est plus à l'écran, et reste fixe pour les
// visiteurs qui ont demandé moins d'animations.

const CREME = '255, 240, 200'
// Du doré (e = 0) au crème (e = 1), en douceur
const teinte = (e: number) =>
  `${Math.round(226 + 29 * e)}, ${Math.round(188 + 52 * e)}, ${Math.round(74 + 126 * e)}`

// Notes : départ sur la portée (0 à 1), ligne (-2 à 2), taille, double croche ou simple
const NOTES = [
  { depart: 0.02, ligne: 1, taille: 1, double: false },
  { depart: 0.19, ligne: -1, taille: 0.9, double: true },
  { depart: 0.36, ligne: 2, taille: 1.1, double: false },
  { depart: 0.53, ligne: 0, taille: 0.85, double: false },
  { depart: 0.7, ligne: 1, taille: 1, double: true },
  { depart: 0.86, ligne: -1, taille: 1.05, double: false },
]

const bord = (v: number) => Math.max(0, Math.min(1, v))
const doux = (v: number) => { const x = bord(v); return x * x * (3 - 2 * x) }

function dessiner(ctx: CanvasRenderingContext2D, L: number, H: number, t: number) {
  ctx.clearRect(0, 0, L, H)
  const k = H / 188 // échelle : 1 sur ordinateur, plus petit sur téléphone
  const tete = 1.12 * doux(t / 2.3) // avancée du tracé

  const axe = (u: number) =>
    H * 0.52 +
    30 * k * Math.sin(u * 5.6 - t * 0.55 + 0.6) +
    11 * k * Math.sin(u * 11 - t * 0.9)
  // Écart entre les lignes : se resserre aux extrémités et respire, comme un ruban
  const ecart = (u: number) =>
    k * (2.2 + 9.5 * Math.pow(Math.sin(Math.PI * bord(u)), 0.8) * (0.72 + 0.28 * Math.sin(u * 7 - t * 0.7)))
  const y = (u: number, ligne: number) => axe(u) + ligne * ecart(u)
  const voile = (u: number) => doux(u / 0.16) * doux((1 - u) / 0.22) * doux((tete - u) / 0.1)

  // Reflet qui parcourt la portée toutes les 6 secondes
  const reflet = ((t - 2.6) % 6) / 2.4

  const N = 110
  ctx.lineCap = 'butt'
  for (let ligne = -2; ligne <= 2; ligne++) {
    for (let i = 0; i < N; i++) {
      const u = i / N
      const a = voile(u + 0.5 / N)
      if (a < 0.01) continue
      const eclat = Math.min(1,
        Math.exp(-Math.pow((u - reflet * 1.2) / 0.1, 2)) * (t > 2.6 ? 1 : 0) +
        Math.exp(-Math.pow((u - tete + 0.08) / 0.08, 2)))
      ctx.strokeStyle = `rgba(${teinte(eclat)}, ${a * (0.82 + eclat * 0.18)})`
      ctx.lineWidth = (1.4 + eclat * 0.8) * Math.max(0.75, k)
      ctx.beginPath()
      ctx.moveTo(u * L, y(u, ligne))
      ctx.lineTo((u + 1.04 / N) * L, y(u + 1.04 / N, ligne))
      ctx.stroke()
    }
  }

  // Notes
  for (const n of NOTES) {
    const u = (n.depart + t * 0.045) % 1
    const a = voile(u)
    if (a < 0.02) continue
    const pente = Math.atan2(axe(u + 0.01) - axe(u - 0.01), 0.02 * L)
    const s = 7.2 * n.taille * Math.max(0.62, k)
    ctx.save()
    ctx.lineCap = 'round'
    ctx.translate(u * L, y(u, n.ligne))
    ctx.rotate(pente * 0.8)
    ctx.globalAlpha = a
    ctx.fillStyle = ctx.strokeStyle = `rgb(${CREME})`
    ctx.shadowColor = 'rgba(60, 15, 20, 0.55)'
    ctx.shadowBlur = 6
    const tetes = n.double ? [0, s * 2.7] : [0]
    for (const dx of tetes) {
      ctx.beginPath()
      ctx.ellipse(dx, 0, s, s * 0.74, -0.38, 0, Math.PI * 2)
      ctx.fill()
      ctx.lineWidth = s * 0.24
      ctx.beginPath()
      ctx.moveTo(dx + s * 0.86, -s * 0.2)
      ctx.lineTo(dx + s * 0.86, -s * 4.1)
      ctx.stroke()
    }
    ctx.beginPath()
    if (n.double) {
      ctx.lineCap = 'butt'
      ctx.lineWidth = s * 0.72
      ctx.moveTo(s * 0.74, -s * 3.9)
      ctx.lineTo(s * 3.68, -s * 3.9)
      ctx.stroke()
    } else {
      ctx.moveTo(s * 0.86, -s * 4.1)
      ctx.bezierCurveTo(s * 1.1, -s * 2.9, s * 2.7, -s * 2.8, s * 1.9, -s * 1.1)
      ctx.bezierCurveTo(s * 2.1, -s * 2.3, s * 1.2, -s * 2.5, s * 0.86, -s * 2.8)
      ctx.fill()
    }
    ctx.restore()
  }
}

export default function TitreSwing({ texte }: { texte: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const calme = window.matchMedia('(prefers-reduced-motion: reduce)')
    let L = 0
    let H = 0
    let image = 0
    let temps = 0
    let avant = 0
    let visible = true

    const mesurer = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      L = canvas.clientWidth
      H = canvas.clientHeight
      canvas.width = Math.round(L * dpr)
      canvas.height = Math.round(H * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      dessiner(ctx, L, H, calme.matches ? 5 : temps)
    }
    const boucle = (maintenant: number) => {
      // Un onglet mis en pause ne fait pas sauter l'animation
      if (avant) temps += Math.min((maintenant - avant) / 1000, 0.05)
      avant = maintenant
      dessiner(ctx, L, H, temps)
      image = requestAnimationFrame(boucle)
    }
    const relancer = () => {
      cancelAnimationFrame(image)
      avant = 0
      if (calme.matches) dessiner(ctx, L, H, 5)
      else if (visible) image = requestAnimationFrame(boucle)
    }

    const taille = new ResizeObserver(mesurer)
    taille.observe(canvas)
    const ecran = new IntersectionObserver(([e]) => { visible = e.isIntersecting; relancer() })
    ecran.observe(canvas)
    calme.addEventListener('change', relancer)
    mesurer()

    return () => {
      cancelAnimationFrame(image)
      taille.disconnect()
      ecran.disconnect()
      calme.removeEventListener('change', relancer)
    }
  }, [])

  return (
    <span className={styles.cadre}>
      <canvas ref={ref} className={styles.portee} aria-hidden="true" />
      <span className={styles.titre} style={{ display: 'inline-block' }}>
        <span className="text-shimmer">{texte}</span>
      </span>
    </span>
  )
}
