import { useEffect, useState } from 'react'

/**
 * useState that is persisted in localStorage.
 * Falls back to the initial value if storage is unavailable or corrupted.
 */
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key)
      return stored !== null ? JSON.parse(stored) : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Storage full or blocked (private mode) – ignore silently
    }
  }, [key, value])

  return [value, setValue]
}
