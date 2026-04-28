import { getCategoryConfig } from '../lib/categories.js'

// Pastille colorée pour la catégorie d'un mail.
// Style sobre : fond pastel + texte de la couleur d'accent.
export default function CategoryBadge({ category, size = 'sm' }) {
  const config = getCategoryConfig(category)
  const sizeClasses = size === 'sm'
    ? 'text-[10px] px-1.5 py-0.5'
    : 'text-xs px-2 py-1'

  return (
    <span
      className={`inline-flex items-center font-medium rounded ${sizeClasses}`}
      style={{ color: config.color, backgroundColor: config.bg }}
    >
      {config.label}
    </span>
  )
}
