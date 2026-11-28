import { useMemo } from 'react'
import { useParams } from 'react-router-dom'
import useFetch from '../hooks/useFetch'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { getMapById } from '../services/api'
import Loader from '../components/common/Loader'
import ErrorMessage from '../components/common/ErrorMessage'
import BackLink from '../components/common/BackLink'
import FavoriteButton from '../components/common/FavoriteButton'
import MinimapWithCallouts from '../components/maps/MinimapWithCallouts'

export default function MapDetailPage() {
  const { id } = useParams()

  const { data: map, loading, error, retry } = useFetch(() => getMapById(id), [id])
  useDocumentTitle(map?.displayName || 'Map')

  // Group callout names by area, e.g. [["A", ["Main", "Site"]], ["Mid", [...]]]
  const calloutGroups = useMemo(() => {
    const groups = {}
    ;(map?.callouts || []).forEach((c) => {
      const area = c.superRegionName || 'Other'
      if (!groups[area]) groups[area] = new Set()
      groups[area].add(c.regionName)
    })
    return Object.entries(groups).map(([area, names]) => [area, [...names].sort()])
  }, [map])

  if (loading) return <Loader />
  if (error) return <ErrorMessage message={error} onRetry={retry} />
  if (!map) return null

  return (
    <div>
      <BackLink to="/maps" label="Back to maps" />

      <img src={map.splash} alt={map.displayName} className="mt-4 h-64 w-full rounded-lg object-cover" />

      <div className="mt-4 flex items-center gap-3">
        <h1 className="text-4xl font-bold">{map.displayName}</h1>
        <FavoriteButton
          type="maps"
          item={{ id: map.uuid, name: map.displayName, image: map.listViewIcon || map.splash, subtitle: map.tacticalDescription || 'Map' }}
        />
      </div>
      <p className="text-gray-400">
        {map.tacticalDescription || 'Other mode'}
        {map.coordinates && ` · ${map.coordinates}`}
      </p>

      <div className="mt-6 grid gap-8 md:grid-cols-2">
        <div>
          <h2 className="mb-2 text-2xl font-bold">About</h2>
          <p className="text-gray-300">{map.narrativeDescription || 'No description available.'}</p>

          {calloutGroups.length > 0 && (
            <>
              <h2 className="mb-2 mt-6 text-2xl font-bold">Callouts</h2>
              {calloutGroups.map(([area, names]) => (
                <p key={area} className="mb-2 text-sm">
                  <strong className="text-red-400">{area}:</strong>{' '}
                  <span className="text-gray-300">{names.join(', ')}</span>
                </p>
              ))}
            </>
          )}
        </div>

        <MinimapWithCallouts map={map} />
      </div>
    </div>
  )
}