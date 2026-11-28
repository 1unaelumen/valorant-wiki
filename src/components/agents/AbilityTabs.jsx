import { useState } from 'react'
import { abilityKey, sortAbilities } from '../../utils/format'

/** Click an ability icon to read its description */
export default function AbilityTabs({ abilities = [] }) {
  const sorted = sortAbilities(abilities).filter((a) => a.displayName)
  const [activeIndex, setActiveIndex] = useState(0)
  const active = sorted[activeIndex]

  if (!sorted.length) return null

  return (
    <div>
      <h2 className="mb-3 text-2xl font-bold">Abilities</h2>

      <div className="flex flex-wrap gap-2">
        {sorted.map((ability, index) => (
          <button
            key={ability.slot + ability.displayName}
            onClick={() => setActiveIndex(index)}
            className={`rounded border p-2 ${
              index === activeIndex ? 'border-red-500 bg-gray-700' : 'border-gray-700 bg-gray-800 hover:bg-gray-700'
            }`}
          >
            {ability.displayIcon ? (
              <img src={ability.displayIcon} alt={ability.displayName} className="h-10 w-10" />
            ) : (
              <span className="block h-10 w-10 leading-10">{ability.displayName[0]}</span>
            )}
            <span className="block text-xs text-gray-400">{abilityKey(ability.slot)}</span>
          </button>
        ))}
      </div>

      {active && (
        <div className="mt-3 rounded border border-gray-700 bg-gray-800 p-4">
          <h3 className="text-lg font-semibold">
            {active.displayName} <span className="text-sm text-gray-400">({abilityKey(active.slot)})</span>
          </h3>
          <p className="mt-1 text-gray-300">{active.description}</p>
        </div>
      )}
    </div>
  )
}
