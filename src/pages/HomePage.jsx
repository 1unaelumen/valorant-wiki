import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import useFetch from '../hooks/useFetch'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { getAgents, getMaps, getWeapons } from '../services/api'

// Main sections linked from the home page
const SECTIONS = [
  { to: '/agents', title: 'Agents', text: 'All playable agents, their roles and abilities.' },
  { to: '/weapons', title: 'Weapons', text: 'Prices, stats and damage by range.' },
  { to: '/maps', title: 'Maps', text: 'Map descriptions, minimaps and callouts.' },
  { to: '/ranks', title: 'Ranks', text: 'Competitive ranks from Iron to Radiant.' },
  { to: '/compare', title: 'Compare', text: 'Compare two weapons side by side.' },
  { to: '/favorites', title: 'Favorites', text: 'Agents, weapons and maps you saved.' },
]

export default function HomePage() {
  useDocumentTitle(null)

  // Load the three main lists in parallel for the counts and the featured agent
  const { data, loading } = useFetch(
    () => Promise.all([getAgents(), getWeapons(), getMaps()]),
    []
  )
  const [agents = [], weapons = [], maps = []] = data || []

  // Pick a random agent to show on the home page
  const featured = useMemo(
    () => (agents.length ? agents[Math.floor(Math.random() * agents.length)] : null),
    [agents]
  )

  return (
    <div>
      <section className="py-6">
        <h1 className="text-4xl font-bold">Welcome to the Valorant Wiki</h1>
        <p className="mt-3 max-w-2xl text-gray-300">
          VALORANT is a free-to-play 5v5 tactical shooter made by Riot Games. Each player picks an agent with
          special abilities, and teams take turns attacking and defending a bomb site. This wiki shows
          information about the game's agents, weapons, maps and ranks using data from valorant-api.com.
        </p>

        {!loading && (
          <p className="mt-3 text-sm text-gray-400">
            Currently there are {agents.length} agents, {weapons.length} weapons and{' '}
            {maps.filter((m) => m.tacticalDescription).length} competitive maps.
          </p>
        )}
      </section>

      <h2 className="mb-3 mt-4 text-2xl font-bold">Sections</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SECTIONS.map((section) => (
          <Link
            key={section.to}
            to={section.to}
            className="rounded-lg border border-gray-700 bg-gray-800 p-4 hover:border-red-500"
          >
            <h3 className="text-lg font-semibold text-red-400">{section.title}</h3>
            <p className="mt-1 text-sm text-gray-400">{section.text}</p>
          </Link>
        ))}
      </div>

      {featured && (
        <div className="mt-8">
          <h2 className="mb-3 text-2xl font-bold">Random Agent</h2>
          <Link
            to={`/agents/${featured.uuid}`}
            className="flex items-center gap-4 rounded-lg border border-gray-700 bg-gray-800 p-4 hover:border-red-500"
          >
            <img src={featured.displayIcon} alt={featured.displayName} className="h-24 w-24 rounded" />
            <div>
              <h3 className="text-xl font-semibold">{featured.displayName}</h3>
              <p className="text-sm text-gray-400">{featured.role?.displayName}</p>
              <p className="mt-1 line-clamp-2 text-sm text-gray-300">{featured.description}</p>
            </div>
          </Link>
        </div>
      )}
    </div>
  )
}