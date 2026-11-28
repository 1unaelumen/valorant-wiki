/**
 * API layer for valorant-api.com
 * ----------------------------------------------------------------
 * All network requests in the app go through this file, so UI
 * components never need to know URLs or response shapes.
 *
 * - Every response looks like { status: 200, data: ... }
 * - Responses are cached in memory per URL, so moving between
 *   pages does not refetch the same data.
 */

const BASE_URL = 'https://valorant-api.com/v1'

// Simple in-memory cache: key -> Promise of data
const cache = new Map()

/**
 * Low-level GET helper.
 * @param {string} path    e.g. "/agents"
 * @param {object} params  query params, e.g. { isPlayableCharacter: true }
 */
async function request(path, params = {}) {
  const query = new URLSearchParams(params).toString()
  const url = `${BASE_URL}${path}${query ? `?${query}` : ''}`

  if (cache.has(url)) return cache.get(url)

  const promise = fetch(url)
    .then(async (res) => {
      if (!res.ok) {
        throw new Error(`Request failed (${res.status})`)
      }
      const json = await res.json()
      if (json.status !== 200) {
        throw new Error(json.error || 'Unexpected API response')
      }
      return json.data
    })
    .catch((err) => {
      // Do not keep failed requests in the cache, so "Retry" works
      cache.delete(url)
      throw err
    })

  cache.set(url, promise)
  return promise
}

/* ---------------------------- Agents ---------------------------- */

export function getAgents() {
  // isPlayableCharacter=true removes duplicate / NPC entries
  return request('/agents', { isPlayableCharacter: true })
}

export function getAgentById(uuid) {
  return request(`/agents/${uuid}`)
}

/* ---------------------------- Weapons --------------------------- */

export function getWeapons() {
  return request('/weapons')
}

export function getWeaponById(uuid) {
  return request(`/weapons/${uuid}`)
}

/* ----------------------------- Maps ----------------------------- */

export function getMaps() {
  return request('/maps')
}

export function getMapById(uuid) {
  return request(`/maps/${uuid}`)
}

/* ------------------------- Misc / extras ------------------------ */

/** Competitive rank tiers, grouped by episode */
export function getCompetitiveTiers() {
  return request('/competitivetiers')
}