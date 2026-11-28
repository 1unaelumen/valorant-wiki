import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import useFetch from '../hooks/useFetch'
import useDebounce from '../hooks/useDebounce'
import useQueryState from '../hooks/useQueryState'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { getWeapons } from '../services/api'
import PageHeader from '../components/common/PageHeader'
import SearchBar from '../components/common/SearchBar'
import FilterChips from '../components/common/FilterChips'
import EmptyState from '../components/common/EmptyState'
import ErrorMessage from '../components/common/ErrorMessage'
import Loader from '../components/common/Loader'
import WeaponCard from '../components/weapons/WeaponCard'
import { weaponCategory } from '../utils/format'

// Same order as the in-game buy menu
const CATEGORY_ORDER = ['Sidearm', 'SMG', 'Shotgun', 'Rifle', 'Sniper', 'Heavy', 'Melee']

const SORTS = {
  category: (a, b) =>
    CATEGORY_ORDER.indexOf(weaponCategory(a.category)) - CATEGORY_ORDER.indexOf(weaponCategory(b.category)) ||
    (a.shopData?.cost ?? 0) - (b.shopData?.cost ?? 0),
  'price-asc': (a, b) => (a.shopData?.cost ?? 0) - (b.shopData?.cost ?? 0),
  'price-desc': (a, b) => (b.shopData?.cost ?? 0) - (a.shopData?.cost ?? 0),
  name: (a, b) => a.displayName.localeCompare(b.displayName),
}

export default function WeaponsPage() {
  useDocumentTitle('Weapons')
  const [, setSearchParams] = useSearchParams()

  const { data: weapons, loading, error, retry } = useFetch(() => getWeapons(), [])

  const [query, setQuery] = useQueryState('q')
  const [category, setCategory] = useQueryState('category')
  const [sort, setSort] = useQueryState('sort', 'category')
  const debouncedQuery = useDebounce(query)

  // Category buttons, built from the categories that exist in the data
  const categoryOptions = useMemo(() => {
    const found = new Set((weapons || []).map((w) => weaponCategory(w.category)))
    return CATEGORY_ORDER.filter((c) => found.has(c)).map((c) => ({ value: c, label: c }))
  }, [weapons])

  const visibleWeapons = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase()
    return (weapons || [])
      .filter((w) => !category || weaponCategory(w.category) === category)
      .filter((w) => !q || w.displayName.toLowerCase().includes(q))
      .sort(SORTS[sort] || SORTS.category)
  }, [weapons, category, debouncedQuery, sort])

  return (
    <div>
      <PageHeader
        title="Weapons"
        description="All weapons with their prices. Click a weapon to see its stats."
        count={weapons ? visibleWeapons.length : undefined}
      />

      <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <FilterChips options={categoryOptions} value={category} onChange={setCategory} />
        <div className="flex gap-2">
          <SearchBar value={query} onChange={setQuery} placeholder="Search weapons..." />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded border border-gray-600 bg-gray-800 px-2 text-sm"
          >
            <option value="category">Sort: Category</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name">Name: A-Z</option>
          </select>
        </div>
      </div>

      {loading && <Loader />}
      {error && <ErrorMessage message={error} onRetry={retry} />}

      {!loading && !error && visibleWeapons.length === 0 && (
        <EmptyState
          title="No weapons found."
          action={
            <button onClick={() => setSearchParams({}, { replace: true })} className="text-red-400 underline">
              Clear filters
            </button>
          }
        />
      )}

      {!loading && !error && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {visibleWeapons.map((weapon) => (
            <WeaponCard key={weapon.uuid} weapon={weapon} />
          ))}
        </div>
      )}
    </div>
  )
}