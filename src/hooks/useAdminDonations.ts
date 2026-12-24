// PATH: src/hooks/useAdminDonations.ts
'use client'

import { useCallback, useEffect, useState } from 'react'
import type { Doc } from '../../convex/_generated/dataModel'

type Stats = {
  totalCollected: number
  totalDonors: number
  totalDonations: number
  cerfaPending: number
  cerfaGenerated: number
  thisMonth: number
  byPalier: Record<string, number>
}

// Remplace useQuery(api.donations.*) : les données passent désormais par une
// route protégée. undefined = chargement (même comportement que useQuery).
// Rafraîchissement auto toutes les 30 s et au retour sur l'onglet.
export function useAdminDonations() {
  const [donations, setDonations] = useState<Doc<'donations'>[] | undefined>(undefined)
  const [stats, setStats] = useState<Stats | undefined>(undefined)

  const refresh = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/donations', { cache: 'no-store' })
      if (res.status === 401) { window.location.href = '/dashboard/login'; return }
      if (!res.ok) return
      const data = await res.json()
      setDonations(data.donations)
      setStats(data.stats)
    } catch {}
  }, [])

  useEffect(() => {
    refresh()
    const t = setInterval(refresh, 30_000)
    const onFocus = () => refresh()
    window.addEventListener('focus', onFocus)
    return () => { clearInterval(t); window.removeEventListener('focus', onFocus) }
  }, [refresh])

  return { donations, stats, refresh }
}
