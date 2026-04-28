import { useEffect, useState } from 'react'
import { Copy, ExternalLink, Check } from 'lucide-react'

// Éditeur du brouillon de réponse.
// On garde une copie locale (draft) pour éviter de PATCH Airtable à chaque
// frappe — on ne sauvegarde qu'au blur.
export default function DraftEditor({ initialDraft, onSave, gmailLink }) {
  const [draft, setDraft] = useState(initialDraft || '')
  const [copied, setCopied] = useState(false)

  // Re-sync quand on change de mail sélectionné
  useEffect(() => {
    setDraft(initialDraft || '')
  }, [initialDraft])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(draft)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      // Si le clipboard est bloqué (contexte non sécurisé), on échoue silencieusement
    }
  }

  const handleBlur = () => {
    if (draft !== (initialDraft || '')) {
      onSave(draft)
    }
  }

  return (
    <div className="space-y-2">
      <textarea
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={handleBlur}
        rows={6}
        className="w-full p-3 text-sm bg-surface border border-line rounded-lg focus:outline-none focus:border-ink focus:bg-white transition-colors duration-150 resize-y font-sans"
        placeholder="Brouillon de réponse..."
      />
      <div className="flex gap-2">
        <button
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md border border-line text-ink hover:bg-surface transition-colors duration-150"
        >
          {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? 'Copié' : 'Copier'}
        </button>
        {gmailLink && (
          <a
            href={gmailLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md border border-line text-ink hover:bg-surface transition-colors duration-150"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Ouvrir dans Gmail
          </a>
        )}
      </div>
    </div>
  )
}
