// Configuration centralisée des catégories : couleurs sobres + libellé court.
// On garde ces constantes dans un seul fichier pour pouvoir modifier facilement
// la palette sans toucher aux composants.

export const CATEGORY_CONFIG = {
  Important:    { color: '#DC2626', bg: '#FEF2F2', label: 'Important' },
  Travail:      { color: '#CA8A04', bg: '#FEFCE8', label: 'Travail' },
  Newsletter:   { color: '#9333EA', bg: '#FAF5FF', label: 'Newsletter' },
  Promo:        { color: '#DB2777', bg: '#FDF2F8', label: 'Promo' },
  Notification: { color: '#2563EB', bg: '#EFF6FF', label: 'Notif' },
  Perso:        { color: '#16A34A', bg: '#F0FDF4', label: 'Perso' },
  Spam:         { color: '#6B7280', bg: '#F9FAFB', label: 'Spam' },
}

// Catégorie par défaut si Airtable renvoie un truc inattendu (null, typo…)
export const FALLBACK_CATEGORY = {
  color: '#6B7280',
  bg: '#F9FAFB',
  label: 'Autre',
}

// Helper pour récupérer la config d'une catégorie sans crasher.
export function getCategoryConfig(category) {
  return CATEGORY_CONFIG[category] || FALLBACK_CATEGORY
}

// Liste ordonnée pour les chips de filtre
export const CATEGORIES_LIST = Object.keys(CATEGORY_CONFIG)
