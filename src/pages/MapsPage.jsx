import { useMemo } from 'react'
import useFetch from '../hooks/useFetch'
import useDebounce from '../hooks/useDebounce'
import useQueryState from '../hooks/useQueryState'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { getMaps } from '../services/api'
import PageHeader from '../components/common/PageHeader'
import SearchBar from '../components/common/SearchBar'
import FilterChips from '../components/common/FilterChips'
import EmptyState from '../components/common/EmptyState'
import ErrorMessage from '../components/common/ErrorMessage'
import Loader from '../components/common/Loader'
import MapCard from '../components/maps/MapCard'

/**
 * Map types:
 *  - competitive: bomb maps (they have a tacticalDescription like "A/B Sites")
 *  - other: Range, Team Deathmatch and Skirmish maps
 */
const TYPE_OPTIONS = [
  { value: 'competitive', label: 'Competitive' },
  { value: 'other', label: 'Other modes' },
]

export default function MapsPage() {
  useDocumentTitle('Maps')

  const { data: maps, loading, error, retry } = useFetch(() => getMaps(), [])

  const [query, setQuery] = useQueryState('q')
  const [type, setType] = useQueryState('type', 'competitive')
  const debouncedQuery = useDebounce(query)

  const visibleMaps = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase()
    return (maps || [])
      .filter((m) => {
        if (type === 'competitive') return Boolean(m.tacticalDescription)
        if (type === 'other') return !m.tacticalDescription
        return true
      })
      .filter((m) => !q || m.displayName.toLowerCase().includes(q))
      .sort((a, b) => a.displayName.localeCompare(b.displayName))
  }, [maps, type, debouncedQuery])

  return (
    <div>
      <PageHeader
        title="Maps"
        description="All maps in the game. Click a map to see its minimap and callouts."
        count={maps ? visibleMaps.length : undefined}
      />

      <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        {/* The "All" button uses type='all' because the default type is 'competitive' */}
        <FilterChips options={TYPE_OPTIONS} value={type === 'all' ? '' : type} onChange={(v) => setType(v || 'all')} />
        <SearchBar value={query} onChange={setQuery} placeholder="Search maps..." />
      </div>

      {loading && <Loader />}
      {error && <ErrorMessage message={error} onRetry={retry} />}
      {!loading && !error && visibleMaps.length === 0 && <EmptyState title="No maps found." />}

      {!loading && !error && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleMaps.map((map) => (
            <MapCard key={map.uuid} map={map} />
          ))}
        </div>
      )}
    </div>
  )
}