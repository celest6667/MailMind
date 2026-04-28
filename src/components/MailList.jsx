import { Mail } from 'lucide-react'
import MailListItem from './MailListItem.jsx'

// Colonne gauche : la liste de mails filtrée et triée.
export default function MailList({ mails, selectedId, onSelect, loading }) {
  if (loading && mails.length === 0) {
    return <ListSkeleton />
  }

  if (!mails.length) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-muted p-8 text-center">
        <Mail className="w-8 h-8 mb-2 opacity-40" />
        <p className="text-sm">Aucun mail ne correspond aux filtres.</p>
      </div>
    )
  }

  return (
    <div className="overflow-y-auto h-full">
      {mails.map((mail) => (
        <MailListItem
          key={mail.recordId}
          mail={mail}
          selected={mail.recordId === selectedId}
          onClick={() => onSelect(mail.recordId)}
        />
      ))}
    </div>
  )
}

// Skeleton de chargement : 6 lignes grises animées
function ListSkeleton() {
  return (
    <div className="overflow-hidden">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="px-4 py-3 border-b border-line animate-pulse">
          <div className="flex justify-between mb-2">
            <div className="h-3 w-16 bg-line rounded" />
            <div className="h-3 w-10 bg-line rounded" />
          </div>
          <div className="h-3.5 w-1/2 bg-line rounded mb-1.5" />
          <div className="h-3 w-3/4 bg-line rounded mb-1.5" />
          <div className="h-2.5 w-full bg-line rounded" />
        </div>
      ))}
    </div>
  )
}
