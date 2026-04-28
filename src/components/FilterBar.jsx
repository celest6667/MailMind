import { Search } from 'lucide-react'
import { CATEGORIES_LIST, getCategoryConfig } from '../lib/categories.js'

// Barre de filtres : recherche texte + chips catégories + toggle "masquer traités".
export default function FilterBar({
  search,
  onSearchChange,
  selectedCategories,
  onToggleCategory,
  hideTreated,
  onToggleHideTreated,
}) {
  return (
    <div className="px-4 pt-4 pb-3 border-b border-line bg-white space-y-3">
      {/* Champ de recherche */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Rechercher..."
          className="w-full pl-9 pr-3 py-2 text-sm bg-surface border border-line rounded-lg focus:outline-none focus:border-ink focus:bg-white transition-colors duration-150 placeholder:text-muted"
        />
      </div>

      {/* Chips catégories */}
      <div className="flex flex-wrap gap-1.5">
        {CATEGORIES_LIST.map((cat) => {
          const config = getCategoryConfig(cat)
          const active = selectedCategories.includes(cat)
          return (
            <button
              key={cat}
              onClick={() => onToggleCategory(cat)}
              className={`text-xs px-2.5 py-1 rounded-md border transition-colors duration-150 ${
                active
                  ? 'border-transparent font-medium'
                  : 'border-line text-muted hover:text-ink hover:border-ink/30'
              }`}
              style={
                active
                  ? { backgroundColor: config.bg, color: config.color }
                  : undefined
              }
            >
              {config.label}
            </button>
          )
        })}
      </div>

      {/* Toggle masquer traités */}
      <label className="flex items-center gap-2 text-xs text-muted cursor-pointer select-none hover:text-ink transition-colors duration-150">
        <input
          type="checkbox"
          checked={hideTreated}
          onChange={(e) => onToggleHideTreated(e.target.checked)}
          className="w-3.5 h-3.5 accent-ink cursor-pointer"
        />
        Masquer les traités
      </label>
    </div>
  )
}
