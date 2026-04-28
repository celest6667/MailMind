import { CheckCircle2, Inbox } from 'lucide-react'
import CategoryBadge from './CategoryBadge.jsx'
import DraftEditor from './DraftEditor.jsx'

// Formate la date complète "lundi 27 avril 2026, 14h32"
function formatFullDate(iso) {
  if (!iso) return ''
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

// État vide affiché quand aucun mail n'est sélectionné.
function EmptyState() {
  return (
    <div className="h-full flex flex-col items-center justify-center text-muted p-8 text-center">
      <Inbox className="w-10 h-10 mb-3 opacity-30" />
      <p className="text-sm">Sélectionne un mail pour voir le détail</p>
    </div>
  )
}

// Visualisation du score d'urgence sous forme de barre 5 segments.
function UrgencyBar({ score }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          className={`h-1.5 w-6 rounded-full transition-colors duration-150 ${
            i <= score ? 'bg-ink' : 'bg-line'
          }`}
        />
      ))}
    </div>
  )
}

// Bloc encadré pour les sections "Résumé IA" / "Actions extraites"
function Section({ title, children }) {
  return (
    <div>
      <h3 className="text-[10px] font-semibold tracking-wider text-muted mb-2">
        {title}
      </h3>
      <div className="text-sm text-ink/90 leading-relaxed whitespace-pre-wrap">
        {children}
      </div>
    </div>
  )
}

export default function MailDetail({ mail, onMarkTreated, onUpdateDraft }) {
  if (!mail) return <EmptyState />

  return (
    <div className="overflow-y-auto h-full">
      <div className="max-w-2xl mx-auto px-8 py-8 space-y-6">
        {/* En-tête */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <CategoryBadge category={mail.categorie} size="md" />
            {mail.estTraite && (
              <span className="inline-flex items-center gap-1 text-xs text-muted">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Traité
              </span>
            )}
          </div>
          <h1 className="text-xl font-semibold text-ink leading-snug">
            {mail.objet}
          </h1>
          <div className="text-sm text-muted">
            <span className="text-ink/80">{mail.expediteur}</span>
            {mail.dateReception && (
              <>
                <span className="mx-2">·</span>
                <span>{formatFullDate(mail.dateReception)}</span>
              </>
            )}
          </div>
        </div>

        {/* Score d'urgence */}
        <div className="flex items-center gap-3 pt-2 border-t border-line">
          <span className="text-[10px] font-semibold tracking-wider text-muted">
            URGENCE
          </span>
          <UrgencyBar score={mail.scoreUrgence} />
          <span className="text-xs text-muted">{mail.scoreUrgence}/5</span>
        </div>

        {/* Résumé IA */}
        {mail.resume && (
          <Section title="RÉSUMÉ IA">{mail.resume}</Section>
        )}

        {/* Actions extraites */}
        {mail.actionsExtraites && (
          <Section title="ACTIONS EXTRAITES">{mail.actionsExtraites}</Section>
        )}

        {/* Brouillon de réponse */}
        {mail.brouillonReponse && (
          <div>
            <h3 className="text-[10px] font-semibold tracking-wider text-muted mb-2">
              BROUILLON DE RÉPONSE
            </h3>
            <DraftEditor
              initialDraft={mail.brouillonReponse}
              onSave={(newDraft) => onUpdateDraft(mail.recordId, newDraft)}
              gmailLink={mail.lienGmail}
            />
          </div>
        )}

        {/* Bouton marquer comme traité */}
        {!mail.estTraite && (
          <div className="pt-4 border-t border-line">
            <button
              onClick={() => onMarkTreated(mail.recordId)}
              className="inline-flex items-center gap-2 text-sm px-4 py-2 rounded-lg bg-ink text-white hover:bg-ink/90 transition-colors duration-150"
            >
              <CheckCircle2 className="w-4 h-4" />
              Marquer comme traité
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
