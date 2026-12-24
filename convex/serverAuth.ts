// PATH: convex/serverAuth.ts
// Seul le serveur Next.js (qui connaît CONVEX_SERVER_SECRET) peut appeler
// les fonctions Convex sensibles. L'URL Convex est publique : sans ce contrôle,
// n'importe qui pourrait lire les donateurs ou modifier les réglages.
export function assertServer(secret: string | undefined) {
  const expected = process.env.CONVEX_SERVER_SECRET
  if (!expected || !secret || secret !== expected) {
    throw new Error("Non autorisé")
  }
}
