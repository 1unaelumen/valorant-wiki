import { useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'

/**
 * Like useState, but the value lives in the URL query string (?key=value).
 * This makes searches and filters shareable and keeps them when the
 * user presses "Back" from a detail page.
 */
export default function useQueryState(key, defaultValue = '') {
  const [searchParams, setSearchParams] = useSearchParams()
  const value = searchParams.get(key) ?? defaultValue

  const setValue = useCallback(
    (next) => {
      setSearchParams(
        (prev) => {
          const params = new URLSearchParams(prev)
          if (next === '' || next === null || next === undefined || next === defaultValue) {
            params.delete(key)
          } else {
            params.set(key, next)
          }
          return params
        },
        { replace: true } // don't add a history entry for every keystroke
      )
    },
    [key, defaultValue, setSearchParams]
  )

  return [value, setValue]
}
