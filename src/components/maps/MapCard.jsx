import { Link } from 'react-router-dom'
import FavoriteButton from '../common/FavoriteButton'

/** Card for one map, using the map's splash image */
export default function MapCard({ map }) {
  const favItem = {
    id: map.uuid,
    name: map.displayName,
    image: map.listViewIcon || map.splash,
    subtitle: map.tacticalDescription || 'Map',
  }

  return (
    <Link
      to={`/maps/${map.uuid}`}
      className="block overflow-hidden rounded-lg border border-gray-700 bg-gray-800 hover:border-red-500"
    >
      <img src={map.splash || map.listViewIcon} alt={map.displayName} loading="lazy" className="h-40 w-full object-cover" />
      <div className="flex items-start justify-between p-3">
        <div>
          <h3 className="font-semibold">{map.displayName}</h3>
          <p className="text-sm text-gray-400">{map.tacticalDescription || 'Other mode'}</p>
        </div>
        <FavoriteButton type="maps" item={favItem} />
      </div>
    </Link>
  )
}
