import { useEffect } from 'react'

/** Sets the browser tab title, e.g. "Jett · Valorant Wiki" */
export default function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · Valorant Wiki` : 'Valorant Wiki'
  }, [title])
}
