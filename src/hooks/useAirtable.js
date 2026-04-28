import { useCallback, useEffect, useRef, useState } from 'react'
import { fetchMails, updateRecord } from '../lib/airtable.js'

// Hook principal : centralise le state des mails + les opérations Airtable.
// Refetch auto toutes les 30s pour voir arriver les nouveaux mails sans F5.
const REFRESH_INTERVAL_MS = 30_000

export function useAirtable() {
  const [mails, setMails] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Ref pour annuler les setState après unmount (évite les warnings React)
  const mountedRef = useRef(true)

  const load = useCallback(async (silent = false) => {
    if (!silent) setLoading(true)
    try {
      const data = await fetchMails()
      if (!mountedRef.current) return
      setMails(data)
      setError(null)
    } catch (err) {
      if (!mountedRef.current) return
      setError(err)
      // En cas d'erreur silencieuse (refetch auto), on garde les mails déjà chargés
    } finally {
      if (mountedRef.current && !silent) setLoading(false)
    }
  }, [])

  // Premier chargement + polling toutes les 30s
  useEffect(() => {
    mountedRef.current = true
    load(false)
    const id = setInterval(() => load(true), REFRESH_INTERVAL_MS)
    return () => {
      mountedRef.current = false
      clearInterval(id)
    }
  }, [load])

  // Marque un mail comme traité (mise à jour optimiste pour réactivité instantanée).
  const markAsTreated = useCallback(async (recordId) => {
    setMails((prev) =>
      prev.map((m) => (m.recordId === recordId ? { ...m, estTraite: true } : m))
    )
    try {
      await updateRecord(recordId, { est_traite: true })
    } catch (err) {
      // Rollback en cas d'erreur
      setMails((prev) =>
        prev.map((m) => (m.recordId === recordId ? { ...m, estTraite: false } : m))
      )
      setError(err)
    }
  }, [])

  // Mise à jour du brouillon (optimiste également).
  const updateDraft = useCallback(async (recordId, newDraft) => {
    let previous
    setMails((prev) =>
      prev.map((m) => {
        if (m.recordId === recordId) {
          previous = m.brouillonReponse
          return { ...m, brouillonReponse: newDraft }
        }
        return m
      })
    )
    try {
      await updateRecord(recordId, { brouillon_reponse: newDraft })
    } catch (err) {
      setMails((prev) =>
        prev.map((m) =>
          m.recordId === recordId ? { ...m, brouillonReponse: previous } : m
        )
      )
      setError(err)
    }
  }, [])

  const refresh = useCallback(() => load(false), [load])

  return { mails, loading, error, refresh, markAsTreated, updateDraft }
}
