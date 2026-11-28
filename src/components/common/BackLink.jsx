import { Link } from 'react-router-dom'

/** "← Back" link used on detail pages */
export default function BackLink({ to, label }) {
  return (
    <Link to={to} className="text-sm text-gray-400 hover:text-red-400">
      ← {label}
    </Link>
  )
}
