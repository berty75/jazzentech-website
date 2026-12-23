// PATH: src/middleware.ts
import { NextRequest, NextResponse } from 'next/server'
import { jwtVerify } from 'jose'

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl

  // Seul le dashboard est protégé (hors page de connexion)
  if (pathname.startsWith('/dashboard/login')) {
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
  matcher: ['/dashboard/:path*'],
}
