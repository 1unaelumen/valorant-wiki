import { useEffect, useState } from 'react'

/**
 * Returns `value` only after it stops changing for `delay` ms.
 * Used by search inputs so filtering does not run on every keystroke.
 */
export default function useDebounce(value, delay = 250) {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])

  return debounced
}
