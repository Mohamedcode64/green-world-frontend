export function normalizeImage(image, apiBase) {
  const base = apiBase || import.meta.env.VITE_API_BASE_URL

  if (!image) return ''
  if (typeof image !== 'string') return ''

  if (image.startsWith('http://') || image.startsWith('https://')) return image
  if (image.startsWith('/') && base) return `${base}${image}`

  return image
}
