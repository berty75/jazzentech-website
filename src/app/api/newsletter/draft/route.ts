// PATH: src/app/api/newsletter/draft/route.ts
//
// Sauvegarde/rechargement du brouillon de newsletter en cours.
// Permet de retrouver, d'un jour à l'autre, une campagne étalée sur plusieurs
// lots (objet, message, et liste complète des destinataires) sans tout re-saisir.
//
// Stocké dans la table settings sous une clé unique, en JSON.
import { NextRequest, NextResponse } from 'next/server'
import { verifySession } from '@/lib/auth'
import { ConvexHttpClient } from 'convex/browser'
import { CONVEX_SECRET } from '@/lib/convexServer'
import { api } from '../../../../../convex/_generated/api'

const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!)
const DRAFT_KEY = 'newsletter:draft'

// GET : renvoie le brouillon courant, ou null s'il n'y en a pas.
export async function GET() {
  if (!(await verifySession())) return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
  try {
    const raw = await convex.query(api.settings.get, { secret: CONVEX_SECRET, key: DRAFT_KEY })
    if (!raw) return NextResponse.json({ draft: null })
    return NextResponse.json({ draft: JSON.parse(raw) })
  } catch (e: any) {
    return NextResponse.json({ draft: null, error: e.message }, { status: 200 })
  }
}

// POST : enregistre le brouillon. Corps attendu : { subject, content, recipients }.
export async function POST(req: NextRequest) {
  if (!(await verifySession())) return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
  try {
    const { subject, content, recipients } = await req.json()
    const value = JSON.stringify({
      subject: subject || '',
      content: content || '',
      recipients: Array.isArray(recipients) ? recipients : [],
      savedAt: Date.now(),
    })
    await convex.mutation(api.settings.set, { secret: CONVEX_SECRET, key: DRAFT_KEY, value })
    return NextResponse.json({ ok: true })
  } catch (e: any) {
    return NextResponse.json({ ok: false, error: e.message }, { status: 500 })
  }
}

// DELETE : efface le brouillon (campagne terminée).
export async function DELETE() {
  if (!(await verifySession())) return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
  try {
    await convex.mutation(api.settings.set, { secret: CONVEX_SECRET, key: DRAFT_KEY, value: '' })
    return NextResponse.json({ ok: true })
  } catch (e: any) {
    return NextResponse.json({ ok: false, error: e.message }, { status: 500 })
  }
}
