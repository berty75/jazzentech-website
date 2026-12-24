// PATH: src/app/api/contacts/route.ts
import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/auth'
import { ConvexHttpClient } from 'convex/browser'
import { CONVEX_SECRET } from '@/lib/convexServer'
import { api } from '../../../../convex/_generated/api'

const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!)

export async function GET() {
  if (!(await verifySession())) return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
  try {
    const clients = await convex.query(api.clients.listClients, { secret: CONVEX_SECRET })
    return NextResponse.json(clients)
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}