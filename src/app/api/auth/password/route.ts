// PATH: src/app/api/auth/password/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { verifySession } from '@/lib/auth'
import { readFile, writeFile } from 'fs/promises'
import { resolve } from 'path'

export async function POST(req: NextRequest) {
  if (!(await verifySession())) return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
  const { currentPassword, newPassword } = await req.json()

  if (!newPassword || newPassword.length < 8) {
    return NextResponse.json({ error: 'Le nouveau mot de passe doit faire au moins 8 caracteres' }, { status: 400 })
  }

  const adminPassword = process.env.ADMIN_PASSWORD
  if (currentPassword !== adminPassword) {
    return NextResponse.json({ error: 'Mot de passe actuel incorrect' }, { status: 401 })
  }

  // En production (Vercel), le disque est en lecture seule : le mot de passe
  // se change dans les variables d'environnement Vercel (ADMIN_PASSWORD).
  if (process.env.VERCEL) {
    return NextResponse.json({ error: "En ligne, le mot de passe se modifie dans les variables d'environnement Vercel (ADMIN_PASSWORD)." }, { status: 501 })
  }
  const envPath = resolve(process.cwd(), '.env.local')
  let envContent = await readFile(envPath, 'utf-8')
  envContent = envContent.replace(/ADMIN_PASSWORD=.*/, `ADMIN_PASSWORD=${newPassword}`)
  await writeFile(envPath, envContent, 'utf-8')

  return NextResponse.json({ ok: true })
}