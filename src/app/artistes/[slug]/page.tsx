// PATH: src/app/artistes/[slug]/page.tsx
import { redirect } from 'next/navigation'

// Les fiches 2026 sont conservées dans page.backup-2026.tsx (non publiées).
// En attendant celles de 2027, les anciennes adresses mènent à la page Artistes.
// Renvoi temporaire (307) : Google saura que ces adresses peuvent resservir.
export default function ArtistePage() {
  redirect('/artistes')
}
