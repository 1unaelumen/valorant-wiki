import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import useFetch from '../hooks/useFetch'
import useDebounce from '../hooks/useDebounce'
import useQueryState from '../hooks/useQueryState'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { getAgents } from '../services/api'
import PageHeader from '../components/common/PageHeader'
import SearchBar from '../components/common/SearchBar'
import FilterChips from '../components/common/FilterChips'
import EmptyState from '../components/common/EmptyState'
import LoadMoreButton from '../components/common/LoadMoreButton'
import ErrorMessage from '../components/common/ErrorMessage'
import Loader from '../components/common/Loader'
import AgentCard from '../components/agents/AgentCard'

// How many agents are shown before pressing "Load more"
const PAGE_SIZE = 12

export default function AgentsPage() {
  useDocumentTitle('Agents')
  const navigate = useNavigate()
  const [, setSearchParams] = useSearchParams()

  const { data: agents, loading, error, retry } = useFetch(() => getAgents(), [])

  // Search + filter values are kept in the URL (?q=...&role=...)
  const [query, setQuery] = useQueryState('q')
  const [role, setRole] = useQueryState('role')
  const debouncedQuery = useDebounce(query)

  // Build the role filter buttons from the data (Duelist, Initiator, ...)
  const roleOptions = useMemo(() => {
    const roles = new Map()
    ;(agents || []).forEach((a) => {
      if (a.role) roles.set(a.role.uuid, { value: a.role.uuid, label: a.role.displayName })
    })
    return [...roles.values()].sort((a, b) => a.label.localeCompare(b.label))
  }, [agents])

  // Apply role filter and search, then sort A-Z
  const visibleAgents = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase()
    return (agents || [])
      .filter((a) => !role || a.role?.uuid === role)
      .filter((a) => !q || a.displayName.toLowerCase().includes(q))
      .sort((a, b) => a.displayName.localeCompare(b.displayName))
  }, [agents, role, debouncedQuery])

  // Pagination: show PAGE_SIZE more agents each time "Load more" is clicked
  const [limit, setLimit] = useState(PAGE_SIZE)
  useEffect(() => setLimit(PAGE_SIZE), [role, debouncedQuery]) // reset when filters change
  const shownAgents = visibleAgents.slice(0, limit)

  // Open a random agent from the current list
  function pickRandom() {
    if (!visibleAgents.length) return
    const agent = visibleAgents[Math.floor(Math.random() * visibleAgents.length)]
    navigate(`/agents/${agent.uuid}`)
  }

  return (
    <div>
      <PageHeader
        title="Agents"
        description="Search agents by name or filter them by role."
        count={agents ? visibleAgents.length : undefined}
      />

      <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <FilterChips options={roleOptions} value={role} onChange={setRole} />
        <div className="flex gap-2">
          <SearchBar value={query} onChange={setQuery} placeholder="Search agents..." />
          <button onClick={pickRandom} className="rounded bg-gray-700 px-3 text-sm hover:bg-gray-600">
            Random
          </button>
        </div>
      </div>

      {loading && <Loader />}
      {error && <ErrorMessage message={error} onRetry={retry} />}

      {!loading && !error && visibleAgents.length === 0 && (
        <EmptyState
          title="No agents found."
          action={
            <button onClick={() => setSearchParams({}, { replace: true })} className="text-red-400 underline">
              Clear filters
            </button>
          }
        />
      )}

      {!loading && !error && (
        <>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {shownAgents.map((agent) => (
              <AgentCard key={agent.uuid} agent={agent} />
            ))}
          </div>
          <LoadMoreButton
            shown={shownAgents.length}
            total={visibleAgents.length}
            onClick={() => setLimit(limit + PAGE_SIZE)}
          />
        </>
      )}
    </div>
  )
}