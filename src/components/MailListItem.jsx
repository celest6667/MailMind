import CategoryBadge from './CategoryBadge.jsx'

// Formate une date ISO en libellé court : "14h32" / "Hier" / "27 avr"
function formatDate(iso) {
  if (!iso) return ''
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''

  const now = new Date()
  const sameDay = d.toDateString() === now.toDateString()
  if (sameDay) {
    return `${String(d.getHours()).padStart(2, '0')}h${String(d.getMinutes()).padStart(2, '0')}`
  }

  const yesterday = new Date(now)
  yesterday.setDate(yesterday.getDate() - 1)
  if (d.toDateString() === yesterday.toDateString()) return 'Hier'

  // Format "27 avr" sinon
  return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })
}

// Extrait le nom lisible d'une adresse "Nom <email@x.com>" sinon renvoie l'email
function displayName(expediteur) {
  if (!expediteur) return ''
  const match = expediteur.match(/^([^<]+)<.*>$/)
  if (match) return match[1].trim().replace(/^"|"$/g, '')
  return expediteur
}

// Une ligne de la liste de mails.
export default function MailListItem({ mail, selected, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left px-4 py-3 border-b border-line transition-colors duration-150 ${
        selected ? 'bg-surface' : 'hover:bg-surface/60'
      } ${mail.estTraite ? 'opacity-60' : ''}`}
    >
      {/* Ligne 1 : badges + heure */}
      <div className="flex items-center justify-between gap-2 mb-1">
        <div className="flex items-center gap-1.5 min-w-0">
          <CategoryBadge category={mail.categorie} />
          {mail.scoreUrgence > 0 && (
            <span className="text-[10px] font-medium text-muted">
              {'•'.repeat(mail.scoreUrgence)}
            </span>
          )}
        </div>
        <span className="text-[11px] text-muted shrink-0">
          {formatDate(mail.dateReception)}
        </span>
      </div>

      {/* Ligne 2 : expéditeur */}
      <div className="text-sm font-medium text-ink truncate">
        {displayName(mail.expediteur) || '(inconnu)'}
      </div>

      {/* Ligne 3 : objet */}
      <div className="text-sm text-ink/80 truncate">{mail.objet}</div>

      {/* Ligne 4 : preview résumé */}
      {mail.resume && (
        <div className="mt-0.5 text-xs text-muted line-clamp-1">
          {mail.resume}
        </div>
      )}
    </button>
  )
}
