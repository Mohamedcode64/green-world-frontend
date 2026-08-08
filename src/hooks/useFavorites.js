import React from 'react'

import { readFavorites } from '../lib/favorites.js'

export function useFavorites() {
  const [items, setItems] = React.useState(() => readFavorites())

  React.useEffect(() => {
    function onChange() {
      setItems(readFavorites())
    }

    window.addEventListener('storage', onChange)
    window.addEventListener('gw:favorites:change', onChange)
    return () => {
      window.removeEventListener('storage', onChange)
      window.removeEventListener('gw:favorites:change', onChange)
    }
  }, [])

  return items
}

export function useFavoritesCount() {
  const items = useFavorites()
  return items.length
}
