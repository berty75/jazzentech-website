// PATH: src/middleware.ts
import { NextRequest, NextResponse } from 'next/server'
import { jwtVerify } from 'jose'

// Fin de prestation : à partir du 1er janvier 2027 à 0 h, heure de Paris
// (= 31/12/2026 à 23 h UTC), tout le site affiche une page d'indisponibilité.
const FIN_SERVICE = Date.parse('2026-12-31T23:00:00Z')

const PAGE_FIN = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Jazz en Tech</title></head><body style="margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#1a1a1a;color:#f7f3e9;font-family:system-ui,sans-serif;text-align:center;padding:2rem"><div><h1 style="color:#d4af37;font-weight:600">Jazz en Tech</h1><p>Le site est momentanément indisponible.</p></div></body></html>`

export async function middleware(req: NextRequest) {
  // Coupure programmée
  if (Date.now() >= FIN_SERVICE) {
    return new NextResponse(PAGE_FIN, {
      status: 503,
      headers: { 'Content-Type': 'text/html; charset=utf-8', 'Retry-After': '86400' },
    })
  }

  const { pathname } = req.nextUrl

  // Seul le dashboard est protégé (hors page de connexion)
  if (!pathname.startsWith('/dashboard') || pathname.startsWith('/dashboard/login')) {
    return NextResponse.next()
  }

  const token = req.cookies.get('jet-admin-token')?.value
  // Pas de clé de repli : sans ADMIN_SECRET, l'accès au dashboard est refusé.
  const secret = process.env.ADMIN_SECRET
  if (!token || !secret) {
    return NextResponse.redirect(new URL('/dashboard/login', req.url))
  }

  try {
    await jwtVerify(token, new TextEncoder().encode(secret))
    return NextResponse.next()
  } catch {
    return NextResponse.redirect(new URL('/dashboard/login', req.url))
  }
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}
