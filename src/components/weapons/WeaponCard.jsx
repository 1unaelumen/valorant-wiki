import { Link } from 'react-router-dom'
import FavoriteButton from '../common/FavoriteButton'
import { weaponCategory } from '../../utils/format'

/** Card for one weapon in the Weapons grid */
export default function WeaponCard({ weapon }) {
  const category = weaponCategory(weapon.category)
  const cost = weapon.shopData?.cost

  const favItem = { id: weapon.uuid, name: weapon.displayName, image: weapon.displayIcon, subtitle: category }

  return (
    <Link
      to={`/weapons/${weapon.uuid}`}
      className="block rounded-lg border border-gray-700 bg-gray-800 p-4 hover:border-red-500"
    >
      <div className="flex h-24 items-center justify-center">
        <img src={weapon.displayIcon} alt={weapon.displayName} loading="lazy" className="max-h-16" />
      </div>
      <div className="mt-3 flex items-start justify-between">
        <div>
          <h3 className="font-semibold">{weapon.displayName}</h3>
          <p className="text-sm text-gray-400">
            {category} · {cost ? `${cost} credits` : 'Free'}
          </p>
        </div>
        <FavoriteButton type="weapons" item={favItem} />
      </div>
    </Link>
  )
}
