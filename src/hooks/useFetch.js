import { useCallback, useEffect, useState } from 'react'

/**
 * Generic data-fetching hook.
 *
 * @param {Function} fetcher  function that returns a Promise (from services/api.js)
 * @param {Array}    deps     re-run the request when these values change
 * @returns {{ data, loading, error, retry }}
 *
 * Example:
 *   const { data, loading, error, retry } = useFetch(() => getAgents(lang), [lang])
 */
export default function useFetch(fetcher, deps = []) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [attempt, setAttempt] = useState(0) // bumping this re-runs the effect

  useEffect(() => {
    // "ignore" prevents setting state from an outdated request
    // (e.g. user navigates to another agent before the first one loads)
    let ignore = false
    setLoading(true)
    setError(null)

    fetcher()
      .then((result) => {
        if (!ignore) setData(result)
      })
      .catch((err) => {
        if (!ignore) setError(err.message || 'Failed to load data')
      })
      .finally(() => {
        if (!ignore) setLoading(false)
      })

    return () => {
      ignore = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, attempt])

  const retry = useCallback(() => setAttempt((n) => n + 1), [])

  return { data, loading, error, retry }
}
