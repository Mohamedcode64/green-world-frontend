export function clampPage(page, totalPages) {
  const safePage = Math.max(parseInt(String(page), 10) || 1, 1)
  if (!totalPages || totalPages < 1) return 1
  return Math.min(safePage, totalPages)
}

export function buildPaginationItems(currentPage, totalPages) {
  if (!totalPages || totalPages < 1) return []

  const current = clampPage(currentPage, totalPages)
  const total = totalPages

  if (total <= 7) {
    const items = []
    for (let p = 1; p <= total; p += 1) {
      items.push(p)
    }
    return items
  }

  if (current <= 4) {
    return [1, 2, 3, 4, 5, 'ellipsis-end', total]
  }

  if (current >= total - 3) {
    return [1, 'ellipsis-start', total - 4, total - 3, total - 2, total - 1, total]
  }

  return [
    1,
    'ellipsis-start',
    current - 1,
    current,
    current + 1,
    'ellipsis-end',
    total
  ]
}
