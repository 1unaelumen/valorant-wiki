import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import useFetch from '../hooks/useFetch'
import useQueryState from '../hooks/useQueryState'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { getWeapons } from '../services/api'
import PageHeader from '../components/common/PageHeader'
import ErrorMessage from '../components/common/ErrorMessage'
import Loader from '../components/common/Loader'
import StatBar from '../components/weapons/StatBar'
import { weaponCategory } from '../utils/format'
import { WEAPON_STATS, closeRangeDamage } from '../utils/weaponStats'

/**
 * Compare two weapons side by side.
 * The selected weapons are stored in the URL (?a=uuid&b=uuid).
 */
export default function ComparePage() {
  useDocumentTitle('Compare weapons')
  const { data: weapons, loading, error, retry } = useFetch(() => getWeapons(), [])

  const [idA, setIdA] = useQueryState('a')
  const [idB, setIdB] = useQueryState('b')

  // Melee has no stats, so it is not in the list
  const options = useMemo(
    () =>
      (weapons || [])
        .filter((w) => w.weaponStats)
        .sort((a, b) => (a.shopData?.cost ?? 0) - (b.shopData?.cost ?? 0)),
    [weapons]
  )

  const weaponA = options.find((w) => w.uuid === idA)
  const weaponB = options.find((w) => w.uuid === idB)

  // Rows to compare: price, damage and the shared stat list
  const rows = [
    { key: 'cost', label: 'Price', suffix: '', max: 5000, higherIsBetter: false, get: (w) => w.shopData?.cost ?? 0 },
    { key: 'head', label: 'Head damage', suffix: '', max: 260, higherIsBetter: true, get: (w) => closeRangeDamage(w, 'headDamage') },
    { key: 'body', label: 'Body damage', suffix: '', max: 150, higherIsBetter: true, get: (w) => closeRangeDamage(w, 'bodyDamage') },
    ...WEAPON_STATS.map((s) => ({ ...s, get: (w) => w.weaponStats?.[s.key] })),
  ]

  /** Returns 'a', 'b' or null depending on which weapon is better in this row */
  function winner(row) {
    if (!weaponA || !weaponB) return null
    const a = row.get(weaponA)
    const b = row.get(weaponB)
    if (typeof a !== 'number' || typeof b !== 'number' || a === b) return null
    return a > b === row.higherIsBetter ? 'a' : 'b'
  }

  if (loading) return <Loader />
  if (error) return <ErrorMessage message={error} onRetry={retry} />

  const sides = [
    { side: 'a', weapon: weaponA, id: idA, setId: setIdA },
    { side: 'b', weapon: weaponB, id: idB, setId: setIdB },
  ]

  return (
    <div>
      <PageHeader title="Compare Weapons" description="Choose two weapons. The better value is shown in red." />

      <div className="grid gap-6 md:grid-cols-2">
        {sides.map(({ side, weapon, id, setId }) => (
          <div key={side} className="rounded-lg border border-gray-700 bg-gray-800 p-4">
            <select
              value={id}
              onChange={(e) => setId(e.target.value)}
              className="w-full rounded border border-gray-600 bg-gray-900 px-2 py-2"
            >
              <option value="">Select a weapon</option>
              {options.map((w) => (
                <option key={w.uuid} value={w.uuid}>
                  {w.displayName} ({weaponCategory(w.category)})
                </option>
              ))}
            </select>

            {weapon ? (
              <div className="mt-4">
                <img src={weapon.displayIcon} alt={weapon.displayName} className="mx-auto h-16" />
                <Link to={`/weapons/${weapon.uuid}`} className="mt-3 block text-center text-xl font-semibold hover:text-red-400">
                  {weapon.displayName}
                </Link>
                <div className="mt-4 space-y-3">
                  {rows.map((row) => (
                    <StatBar
                      key={row.key}
                      label={row.label}
                      value={row.get(weapon)}
                      max={row.max}
                      suffix={row.suffix}
                      highlight={winner(row) === side}
                    />
                  ))}
                </div>
              </div>
            ) : (
              <p className="py-10 text-center text-gray-500">No weapon selected</p>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}