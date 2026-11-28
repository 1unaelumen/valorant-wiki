import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useFavorites } from '../../context/FavoritesContext'

// Main sections shown in the navigation bar
const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/agents', label: 'Agents' },
  { to: '/weapons', label: 'Weapons' },
  { to: '/maps', label: 'Maps' },
  { to: '/ranks', label: 'Ranks' },
  { to: '/compare', label: 'Compare' },
]

function linkClass({ isActive }) {
  return isActive ? 'text-red-400 font-semibold' : 'text-gray-300 hover:text-white'
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { totalCount } = useFavorites()
  const location = useLocation()

  // Close the mobile menu whenever the route changes
  useEffect(() => setOpen(false), [location.pathname])

  return (
    <nav className="bg-gray-800 border-b border-gray-700">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold">
          Valorant <span className="text-red-500">Wiki</span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-5">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
          <NavLink to="/favorites" className={linkClass}>
            Favorites ({totalCount})
          </NavLink>
        </div>

        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          className="md:hidden bg-gray-700 rounded px-3 py-1"
        >
          ☰
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden flex flex-col gap-2 px-4 pb-4">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
          <NavLink to="/favorites" className={linkClass}>
            Favorites ({totalCount})
          </NavLink>
        </div>
      )}
    </nav>
  )
}