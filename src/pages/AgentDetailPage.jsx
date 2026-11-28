import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import useFetch from '../hooks/useFetch'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { getAgentById, getAgents } from '../services/api'
import Loader from '../components/common/Loader'
import ErrorMessage from '../components/common/ErrorMessage'
import BackLink from '../components/common/BackLink'
import FavoriteButton from '../components/common/FavoriteButton'
import AbilityTabs from '../components/agents/AbilityTabs'

export default function AgentDetailPage() {
  const { id } = useParams()

  const { data: agent, loading, error, retry } = useFetch(() => getAgentById(id), [id])

  // All agents (already cached) – used to show other agents with the same role
  const { data: allAgents } = useFetch(() => getAgents(), [])

  useDocumentTitle(agent?.displayName || 'Agent')

  const sameRole = useMemo(
    () => (allAgents || []).filter((a) => a.uuid !== id && agent?.role && a.role?.uuid === agent.role.uuid),
    [allAgents, agent, id]
  )

  if (loading) return <Loader />
  if (error) return <ErrorMessage message={error} onRetry={retry} />
  if (!agent) return null

  return (
    <div>
      <BackLink to="/agents" label="Back to agents" />

      <div className="mt-4 grid gap-6 md:grid-cols-2">
        <img
          src={agent.fullPortrait || agent.displayIcon}
          alt={agent.displayName}
          className="mx-auto max-h-[450px] rounded-lg bg-gray-800"
        />

        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-4xl font-bold">{agent.displayName}</h1>
            <FavoriteButton
              type="agents"
              item={{ id: agent.uuid, name: agent.displayName, image: agent.displayIcon, subtitle: agent.role?.displayName }}
            />
          </div>

          {agent.role && (
            <p className="mt-1 flex items-center gap-2 text-red-400">
              <img src={agent.role.displayIcon} alt="" className="h-4 w-4" />
              {agent.role.displayName}
            </p>
          )}

          <p className="mt-4 text-gray-300">{agent.description}</p>

          {agent.role?.description && (
            <p className="mt-4 rounded border border-gray-700 bg-gray-800 p-3 text-sm text-gray-400">
              <strong className="text-gray-200">{agent.role.displayName}:</strong> {agent.role.description}
            </p>
          )}
        </div>
      </div>

      <div className="mt-8">
        {/* key resets the selected ability when switching agents */}
        <AbilityTabs key={agent.uuid} abilities={agent.abilities} />
      </div>

      {sameRole.length > 0 && (
        <div className="mt-8">
          <h2 className="mb-3 text-2xl font-bold">Other {agent.role.displayName}s</h2>
          <div className="flex flex-wrap gap-3">
            {sameRole.map((a) => (
              <Link
                key={a.uuid}
                to={`/agents/${a.uuid}`}
                className="w-24 rounded border border-gray-700 bg-gray-800 p-2 text-center hover:border-red-500"
              >
                <img src={a.displayIcon} alt="" className="rounded" />
                <span className="mt-1 block text-sm">{a.displayName}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}