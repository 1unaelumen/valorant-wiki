import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import useFetch from '../hooks/useFetch'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { getWeaponById, getWeapons } from '../services/api'
import Loader from '../components/common/Loader'
import ErrorMessage from '../components/common/ErrorMessage'
import BackLink from '../components/common/BackLink'
import FavoriteButton from '../components/common/FavoriteButton'
import StatBar from '../components/weapons/StatBar'
import DamageTable from '../components/weapons/DamageTable'
import { wallPenetration, weaponCategory } from '../utils/format'
import { WEAPON_STATS } from '../utils/weaponStats'

export default function WeaponDetailPage() {
  const { id } = useParams()

  const { data: weapon, loading, error, retry } = useFetch(() => getWeaponById(id), [id])

  // All weapons (already cached) – used for "other weapons in this category"
  const { data: allWeapons } = useFetch(() => getWeapons(), [])

  useDocumentTitle(weapon?.displayName || 'Weapon')

  const sameCategory = useMemo(
    () =>
      (allWeapons || [])
        .filter((w) => w.uuid !== id && weapon && w.category === weapon.category)
        .sort((a, b) => (a.shopData?.cost ?? 0) - (b.shopData?.cost ?? 0)),
    [allWeapons, weapon, id]
  )

  if (loading) return <Loader />
  if (error) return <ErrorMessage message={error} onRetry={retry} />
  if (!weapon) return null

  const stats = weapon.weaponStats
  const category = weaponCategory(weapon.category)

  return (
    <div>
      <BackLink to="/weapons" label="Back to weapons" />

      <div className="mt-4 rounded-lg border border-gray-700 bg-gray-800 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-4xl font-bold">{weapon.displayName}</h1>
            <p className="text-gray-400">
              {category} · {weapon.shopData?.cost ? `${weapon.shopData.cost} credits` : 'Free'}
            </p>
          </div>
          <FavoriteButton
            type="weapons"
            item={{ id: weapon.uuid, name: weapon.displayName, image: weapon.displayIcon, subtitle: category }}
          />
        </div>
        <img src={weapon.displayIcon} alt={weapon.displayName} className="mx-auto mt-6 max-h-40" />
        {stats && (
          <div className="mt-4 text-center">
            <Link to={`/compare?a=${weapon.uuid}`} className="text-red-400 hover:underline">
              Compare with another weapon →
            </Link>
          </div>
        )}
      </div>

      {stats ? (
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="mb-3 text-2xl font-bold">Stats</h2>
            <div className="space-y-3">
              {WEAPON_STATS.map((s) => (
                <StatBar key={s.key} label={s.label} value={stats[s.key]} max={s.max} suffix={s.suffix} />
              ))}
            </div>
            <p className="mt-4 text-sm text-gray-400">
              Wall penetration: <span className="text-gray-200">{wallPenetration(stats.wallPenetration)}</span>
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-2xl font-bold">Damage</h2>
            <DamageTable damageRanges={stats.damageRanges} />
          </div>
        </div>
      ) : (
        <p className="mt-6 text-gray-400">This weapon has no stats (melee).</p>
      )}

      {sameCategory.length > 0 && (
        <div className="mt-8">
          <h2 className="mb-3 text-2xl font-bold">Other {category} weapons</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {sameCategory.map((w) => (
              <Link
                key={w.uuid}
                to={`/weapons/${w.uuid}`}
                className="rounded border border-gray-700 bg-gray-800 p-3 text-center hover:border-red-500"
              >
                <img src={w.displayIcon} alt="" className="mx-auto h-10" />
                <span className="mt-2 block text-sm">{w.displayName}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}