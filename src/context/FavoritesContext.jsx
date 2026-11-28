import { createContext, useCallback, useContext } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'

/**
 * Favorites are stored per category in localStorage:
 *   { agents: [{ id, name, image, subtitle }], weapons: [...], maps: [...] }
 * A small summary of each item is saved so the Favorites page can render
 * without re-fetching everything.
 */
const EMPTY = { agents: [], weapons: [], maps: [] }
const TYPES = Object.keys(EMPTY)

const FavoritesContext = createContext(null)

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useLocalStorage('vw-favorites', EMPTY)

  const isFavorite = useCallback(
    (type, id) => (favorites[type] || []).some((item) => item.id === id),
    [favorites]
  )

  const toggleFavorite = useCallback(
    (type, item) => {
      setFavorites((prev) => {
        const list = prev[type] || []
        const exists = list.some((f) => f.id === item.id)
        return {
          ...EMPTY,
          ...prev,
          [type]: exists ? list.filter((f) => f.id !== item.id) : [...list, item],
        }
      })
    },
    [setFavorites]
  )

  // Count only known types (ignores old keys that may still be in localStorage)
  const totalCount = TYPES.reduce((sum, type) => sum + (favorites[type]?.length || 0), 0)

  return (
    <FavoritesContext.Provider value={{ favorites, isFavorite, toggleFavorite, totalCount }}>
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext)
  if (!ctx) throw new Error('useFavorites must be used inside FavoritesProvider')
  return ctx
}
