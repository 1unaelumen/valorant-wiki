import { Link } from 'react-router-dom'
import useDocumentTitle from '../hooks/useDocumentTitle'

export default function NotFoundPage() {
  useDocumentTitle('Page not found')

  return (
    <div className="py-20 text-center">
      <h1 className="text-5xl font-bold text-red-500">404</h1>
      <p className="mt-2 text-gray-400">This page does not exist.</p>
      <Link to="/" className="mt-4 inline-block text-red-400 underline">
        Go to home page
      </Link>
    </div>
  )
}
