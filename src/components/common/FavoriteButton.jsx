import { useFavorites } from '../../context/FavoritesContext'

/**
 * Star button that adds/removes an item from favorites.
 * `item` must contain at least { id, name, image }.
 * preventDefault stops the click from opening the card's link.
 */
export default function FavoriteButton({ type, item, className = '' }) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const active = isFavorite(type, item.id)

  function handleClick(e) {
    e.preventDefault()
    toggleFavorite(type, item)
  }

  return (
    <button
      onClick={handleClick}
      title={active ? 'Remove from favorites' : 'Add to favorites'}
      className={`text-2xl leading-none ${active ? 'text-yellow-400' : 'text-gray-500 hover:text-yellow-400'} ${className}`}
    >
      {active ? '★' : '☆'}
    </button>
  )
}
