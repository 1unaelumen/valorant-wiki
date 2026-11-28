import { Link } from 'react-router-dom'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { useFavorites } from '../context/FavoritesContext'
import PageHeader from '../components/common/PageHeader'
import EmptyState from '../components/common/EmptyState'
import FavoriteButton from '../components/common/FavoriteButton'

// Each favorite type and the page it links to
const SECTIONS = [
  { type: 'agents', title: 'Agents', path: '/agents' },
  { type: 'weapons', title: 'Weapons', path: '/weapons' },
  { type: 'maps', title: 'Maps', path: '/maps' },
]

/** Favorites are saved in localStorage, so this page does not call the API */
export default function FavoritesPage() {
  useDocumentTitle('Favorites')
  const { favorites, totalCount } = useFavorites()

  return (
    <div>
      <PageHeader title="Favorites" description="Items you starred. They are saved in your browser." count={totalCount} />

      {totalCount === 0 && (
        <EmptyState
          title="You don't have any favorites yet. Click the ☆ on an agent, weapon or map to add it."
          action={
            <Link to="/agents" className="text-red-400 underline">
              Browse agents
            </Link>
          }
        />
      )}

      {SECTIONS.map(({ type, title, path }) => {
        const items = favorites[type] || []
        if (!items.length) return null
        return (
          <div key={type} className="mb-8">
            <h2 className="mb-3 text-2xl font-bold">{title}</h2>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {items.map((item) => (
                <Link
                  key={item.id}
                  to={`${path}/${item.id}`}
                  className="rounded-lg border border-gray-700 bg-gray-800 p-3 hover:border-red-500"
                >
                  {item.image && <img src={item.image} alt="" className="mx-auto h-20 object-contain" />}
                  <div className="mt-2 flex items-start justify-between">
                    <div>
                      <p className="font-semibold">{item.name}</p>
                      {item.subtitle && <p className="text-xs text-gray-400">{item.subtitle}</p>}
                    </div>
                    <FavoriteButton type={type} item={item} />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}
