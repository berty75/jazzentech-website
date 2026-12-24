// PATH: src/app/api/admin/donations/route.ts
// Dons + statistiques pour le dashboard, réservé aux admins connectés.
import { NextResponse } from 'next/server'
import { ConvexHttpClient } from 'convex/browser'
import { CONVEX_SECRET } from '@/lib/convexServer'
import { verifySession } from '@/lib/auth'
import { api } from '../../../../../convex/_generated/api'

const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!)

export const dynamic = 'force-dynamic'

export async function GET() {
  if (!(await verifySession())) return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
  try {
    const [donations, stats] = await Promise.all([
      convex.query(api.donations.listDonations, { secret: CONVEX_SECRET }),
      convex.query(api.donations.getDashboardStats, { secret: CONVEX_SECRET }),
    ])
    return NextResponse.json({ donations, stats }, { headers: { 'Cache-Control': 'no-store' } })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
