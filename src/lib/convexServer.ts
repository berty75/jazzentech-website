// PATH: src/lib/convexServer.ts
// Secret partagé avec Convex (variable CONVEX_SERVER_SECRET, à définir
// à l'identique dans Vercel ET dans Convex). Ne jamais l'exposer côté navigateur.
export const CONVEX_SECRET = process.env.CONVEX_SERVER_SECRET || ''
