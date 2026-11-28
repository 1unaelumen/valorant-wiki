import { useMemo } from 'react'
import useFetch from '../hooks/useFetch'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { getCompetitiveTiers } from '../services/api'
import PageHeader from '../components/common/PageHeader'
import ErrorMessage from '../components/common/ErrorMessage'
import Loader from '../components/common/Loader'

export default function RanksPage() {
  useDocumentTitle('Ranks')
  const { data: episodes, loading, error, retry } = useFetch(() => getCompetitiveTiers(), [])

  // The API returns one rank list per episode; the last one is the current list.
  // Tiers 0-2 are "Unranked" and unused, so they are skipped.
  // Result: [{ division: "IRON", tiers: [Iron 1, Iron 2, Iron 3] }, ...]
  const divisions = useMemo(() => {
    const current = episodes?.[episodes.length - 1]
    const groups = []
    ;(current?.tiers || [])
      .filter((t) => t.tier >= 3 && t.largeIcon)
      .forEach((t) => {
        const last = groups[groups.length - 1]
        if (last && last.division === t.divisionName) last.tiers.push(t)
        else groups.push({ division: t.divisionName, tiers: [t] })
      })
    return groups
  }, [episodes])

  return (
    <div>
      <PageHeader title="Ranks" description="Competitive ranks from lowest to highest." />

      {loading && <Loader />}
      {error && <ErrorMessage message={error} onRetry={retry} />}

      {!loading && !error && (
        <div className="space-y-4">
          {divisions.map((group) => (
            <div key={group.division} className="rounded-lg border border-gray-700 bg-gray-800 p-4">
              <h2 className="mb-3 text-xl font-bold">{group.division}</h2>
              <div className="flex flex-wrap gap-6">
                {group.tiers.map((t) => (
                  <div key={t.tier} className="text-center">
                    <img src={t.largeIcon} alt={t.tierName} loading="lazy" className="mx-auto h-16 w-16" />
                    <p className="mt-1 text-sm text-gray-300">{t.tierName}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}