import { SignJWT, jwtVerify } from 'jose'
import { cookies } from 'next/headers'

// Pas de clé de repli : sans ADMIN_SECRET, aucune session ne peut être créée ni validée.
export function getSecret() {
  const s = process.env.ADMIN_SECRET
  if (!s) throw new Error('ADMIN_SECRET manquant')
  return new TextEncoder().encode(s)
}
const COOKIE = 'jet-admin-token'

export async function createSession() {
  const token = await new SignJWT({ role: 'admin' })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(getSecret())
  ;(await cookies()).set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7,
    path: '/',
  })
}

export async function verifySession(): Promise<boolean> {
  try {
    const token = (await cookies()).get(COOKIE)?.value
    if (!token) return false
    const { payload } = await jwtVerify(token, getSecret())
    // Un jeton de réinitialisation ne doit pas servir de session.
    return payload.role === 'admin'
  } catch {
    return false
  }
}

export async function destroySession() {
  ;(await cookies()).delete(COOKIE)
}