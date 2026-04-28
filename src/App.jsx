import { useEffect, useMemo, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { AlertCircle } from 'lucide-react'
import Header from './components/Header.jsx'
import FilterBar from './components/FilterBar.jsx'
import MailList from './components/MailList.jsx'
import MailDetail from './components/MailDetail.jsx'
import { useAirtable } from './hooks/useAirtable.js'

// Page principale : split view inbox + détail.
function Inbox() {
  const { mails, loading, error, refresh, markAsTreated, updateDraft } = useAirtable()

  const [selectedId, setSelectedId] = useState(null)
  const [search, setSearch] = useState('')
  const [selectedCategories, setSelectedCategories] = useState([])
  const [hideTreated, setHideTreated] = useState(false)

  // Filtre + tri (urgence décroissante puis date décroissante)
  const filteredMails = useMemo(() => {
    const q = search.trim().toLowerCase()
    return mails
      .filter((m) => {
        if (hideTreated && m.estTraite) return false
        if (selectedCategories.length && !selectedCategories.includes(m.categorie)) {
          return false
        }
        if (q) {
          const haystack = `${m.objet} ${m.expediteur} ${m.resume}`.toLowerCase()
          if (!haystack.includes(q)) return false
        }
        return true
      })
      .sort((a, b) => {
        if (b.scoreUrgence !== a.scoreUrgence) return b.scoreUrgence - a.scoreUrgence
        const da = a.dateReception ? new Date(a.dateReception).getTime() : 0
        const db = b.dateReception ? new Date(b.dateReception).getTime() : 0
        return db - da
      })
  }, [mails, search, selectedCategories, hideTreated])

  // Sélection auto du premier mail si rien n'est sélectionné (UX desktop).
  useEffect(() => {
    if (!selectedId && filteredMails.length > 0) {
      setSelectedId(filteredMails[0].recordId)
    }
  }, [filteredMails, selectedId])

  // Si le mail sélectionné disparaît du filtre, on désélectionne.
  useEffect(() => {
    if (selectedId && !filteredMails.find((m) => m.recordId === selectedId)) {
      setSelectedId(filteredMails[0]?.recordId || null)
    }
  }, [filteredMails, selectedId])

  // Calcul des stats du dashboard
  const stats = useMemo(() => {
    const total = mails.length
    const importantUntreated = mails.filter(
      (m) => m.categorie === 'Important' && !m.estTraite
    ).length
    const todayStr = new Date().toDateString()
    const today = mails.filter(
      (m) => m.dateReception && new Date(m.dateReception).toDateString() === todayStr
    ).length
    const treated = mails.filter((m) => m.estTraite).length
    const treatedPct = total ? Math.round((treated / total) * 100) : 0
    return { total, importantUntreated, today, treatedPct }
  }, [mails])

  const selectedMail = filteredMails.find((m) => m.recordId === selectedId) || null

  const toggleCategory = (cat) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    )
  }

  return (
    <div className="h-full flex flex-col">
      <Header stats={stats} onRefresh={refresh} loading={loading} />

      {/* Bandeau d'erreur si Airtable plante */}
      {error && (
        <div className="px-6 py-2 bg-red-50 border-b border-red-100 text-sm text-red-700 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span className="truncate">{error.message}</span>
        </div>
      )}

      {/* Split view : 40% liste / 60% détail */}
      <div className="flex-1 flex overflow-hidden">
        <aside className="w-2/5 min-w-[320px] max-w-[480px] border-r border-line flex flex-col">
          <FilterBar
            search={search}
            onSearchChange={setSearch}
            selectedCategories={selectedCategories}
            onToggleCategory={toggleCategory}
            hideTreated={hideTreated}
            onToggleHideTreated={setHideTreated}
          />
          <div className="flex-1 overflow-hidden">
            <MailList
              mails={filteredMails}
              selectedId={selectedId}
              onSelect={setSelectedId}
              loading={loading}
            />
          </div>
        </aside>

        <main className="flex-1 overflow-hidden">
          <MailDetail
            mail={selectedMail}
            onMarkTreated={markAsTreated}
            onUpdateDraft={updateDraft}
          />
        </main>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Inbox />} />
    </Routes>
  )
}
