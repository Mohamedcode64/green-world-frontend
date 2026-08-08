export const FAVORITES_STORAGE_KEY = 'gw:favorites:v1'

export function readFavorites() {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(FAVORITES_STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function writeFavorites(items) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(Array.isArray(items) ? items : []))
    window.dispatchEvent(new Event('gw:favorites:change'))
  } catch {
    // ignore
  }
}

export function getFavoritesCount() {
  return readFavorites().length
}

export function isFavorite(id) {
  if (!id) return false
  return readFavorites().some((x) => String(x?.id) === String(id))
}

export function toggleFavorite(item) {
  const id = item?.id
  if (!id) return readFavorites()

  const current = readFavorites()
  const exists = current.some((x) => String(x?.id) === String(id))
  const next = exists ? current.filter((x) => String(x?.id) !== String(id)) : [item, ...current]
  writeFavorites(next)
  return next
}

export function removeFavorite(id) {
  if (!id) return readFavorites()
  const current = readFavorites()
  const next = current.filter((x) => String(x?.id) !== String(id))
  writeFavorites(next)
  return next
}
