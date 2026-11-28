import { Link } from 'react-router-dom'
import FavoriteButton from '../common/FavoriteButton'

/** Card for one agent in the Agents grid */
export default function AgentCard({ agent }) {
  const favItem = {
    id: agent.uuid,
    name: agent.displayName,
    image: agent.displayIcon,
    subtitle: agent.role?.displayName,
  }

  return (
    <Link
      to={`/agents/${agent.uuid}`}
      className="block rounded-lg border border-gray-700 bg-gray-800 p-3 hover:border-red-500"
    >
      <img src={agent.displayIcon} alt={agent.displayName} loading="lazy" className="w-full rounded" />
      <div className="mt-2 flex items-start justify-between">
        <div>
          <h3 className="font-semibold">{agent.displayName}</h3>
          <p className="text-sm text-gray-400">{agent.role?.displayName}</p>
        </div>
        <FavoriteButton type="agents" item={favItem} />
      </div>
    </Link>
  )
}
