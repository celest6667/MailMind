import { Inbox, RefreshCw } from 'lucide-react'

// Header avec logo + 4 stats clés du dashboard.
// Les stats sont calculées par App.jsx et passées en props pour rester pur.
export default function Header({ stats, onRefresh, loading }) {
  return (
    <header className="border-b border-line bg-white">
      <div className="px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-md bg-ink flex items-center justify-center">
            <Inbox className="w-4 h-4 text-white" strokeWidth={2.25} />
          </div>
          <span className="font-semibold text-ink tracking-tight">MailMind</span>
        </div>

        {/* Bouton refresh manuel */}
        <button
          onClick={onRefresh}
          disabled={loading}
          className="text-muted hover:text-ink transition-colors duration-150 disabled:opacity-40 disabled:cursor-not-allowed"
          title="Rafraîchir"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {/* Mini dashboard de stats */}
      <div className="px-6 pb-5 grid grid-cols-2 md:grid-cols-4 gap-4">
        <Stat label="TOTAL" value={stats.total} />
        <Stat label="IMPORTANTS NON TRAITÉS" value={stats.importantUntreated} accent />
        <Stat label="REÇUS AUJOURD'HUI" value={stats.today} />
        <Stat label="% TRAITÉS" value={`${stats.treatedPct}%`} />
      </div>
    </header>
  )
}

// Mini composant interne. On le laisse ici car il n'est utilisé que par Header.
function Stat({ label, value, accent }) {
  return (
    <div>
      <div className="text-[10px] font-medium tracking-wider text-muted">
        {label}
      </div>
      <div className={`mt-1 text-2xl font-semibold ${accent ? 'text-ink' : 'text-ink'}`}>
        {value}
      </div>
    </div>
  )
}
