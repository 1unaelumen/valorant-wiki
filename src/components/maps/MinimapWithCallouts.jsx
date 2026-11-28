import { useState } from 'react'

/**
 * Minimap image with callout markers.
 *
 * The API gives each callout a position in game coordinates, plus
 * multipliers to convert them to minimap coordinates (0..1):
 *   x = gameY * xMultiplier + xScalarToAdd
 *   y = gameX * yMultiplier + yScalarToAdd
 */
export default function MinimapWithCallouts({ map }) {
  const [showCallouts, setShowCallouts] = useState(true)

  // Only maps with multipliers can place callouts correctly
  const hasCoordinates = typeof map.xMultiplier === 'number' && map.xMultiplier !== 0
  const callouts = hasCoordinates ? (map.callouts || []).filter((c) => c.location) : []

  if (!map.displayIcon) return null

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-2xl font-bold">Minimap</h2>
        {callouts.length > 0 && (
          <label className="text-sm text-gray-400">
            <input
              type="checkbox"
              checked={showCallouts}
              onChange={(e) => setShowCallouts(e.target.checked)}
              className="mr-1"
            />
            Show callouts
          </label>
        )}
      </div>

      <div className="relative mx-auto max-w-md">
        <img src={map.displayIcon} alt={`${map.displayName} minimap`} className="w-full" />

        {showCallouts &&
          callouts.map((callout, i) => {
            const x = callout.location.y * map.xMultiplier + map.xScalarToAdd
            const y = callout.location.x * map.yMultiplier + map.yScalarToAdd
            return (
              <span
                key={i}
                title={`${callout.superRegionName} ${callout.regionName}`}
                className="absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-500"
                style={{ left: `${x * 100}%`, top: `${y * 100}%` }}
              />
            )
          })}
      </div>
      {callouts.length > 0 && <p className="mt-2 text-center text-xs text-gray-400">Hover a dot to see its name.</p>}
    </div>
  )
}
