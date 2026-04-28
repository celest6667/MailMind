// Couche d'accès à l'API Airtable.
// On garde toute la logique réseau ici pour ne jamais polluer les composants
// avec des fetch inline.

const TOKEN = import.meta.env.VITE_AIRTABLE_TOKEN
const BASE_ID = import.meta.env.VITE_AIRTABLE_BASE_ID
const TABLE_ID = import.meta.env.VITE_AIRTABLE_TABLE_ID

const BASE_URL = `https://api.airtable.com/v0/${BASE_ID}/${TABLE_ID}`

const headers = {
  Authorization: `Bearer ${TOKEN}`,
  'Content-Type': 'application/json',
}

// Transforme un record Airtable brut en objet "mail" plat,
// plus simple à manipuler dans les composants.
function normalizeRecord(record) {
  const f = record.fields || {}
  return {
    recordId: record.id, // id interne Airtable, nécessaire pour les PATCH
    idMessage: f.id_message || '',
    expediteur: f.expediteur || '',
    objet: f.objet || '(sans objet)',
    corps: f.corps || '',
    dateReception: f.date_reception || null,
    categorie: f.categorie || null,
    scoreUrgence: typeof f.score_urgence === 'number' ? f.score_urgence : 0,
    resume: f.resume || '',
    actionsExtraites: f.actions_extraites || '',
    brouillonReponse: f.brouillon_reponse || '',
    estTraite: !!f.est_traite,
    lienGmail: f.lien_gmail || '',
  }
}

// Récupère tous les mails (pagination simple).
// Airtable renvoie max 100 records par page, on suit "offset" si besoin.
export async function fetchMails() {
  if (!TOKEN || !BASE_ID || !TABLE_ID) {
    throw new Error(
      'Variables d\'environnement Airtable manquantes. Vérifie le fichier .env (VITE_AIRTABLE_TOKEN, VITE_AIRTABLE_BASE_ID, VITE_AIRTABLE_TABLE_ID).'
    )
  }

  const all = []
  let offset

  do {
    const url = new URL(BASE_URL)
    url.searchParams.set('pageSize', '100')
    if (offset) url.searchParams.set('offset', offset)

    const res = await fetch(url.toString(), { headers })
    if (!res.ok) {
      const text = await res.text().catch(() => '')
      throw new Error(`Airtable ${res.status} : ${text || res.statusText}`)
    }
    const json = await res.json()
    all.push(...(json.records || []).map(normalizeRecord))
    offset = json.offset
  } while (offset)

  return all
}

// PATCH générique sur un record. fields = objet { nomChamp: valeur }.
export async function updateRecord(recordId, fields) {
  const res = await fetch(`${BASE_URL}/${recordId}`, {
    method: 'PATCH',
    headers,
    body: JSON.stringify({ fields }),
  })
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(`Airtable PATCH ${res.status} : ${text || res.statusText}`)
  }
  const json = await res.json()
  return normalizeRecord(json)
}
