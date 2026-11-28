import { Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import HomePage from './pages/HomePage'
import AgentsPage from './pages/AgentsPage'
import AgentDetailPage from './pages/AgentDetailPage'
import WeaponsPage from './pages/WeaponsPage'
import WeaponDetailPage from './pages/WeaponDetailPage'
import MapsPage from './pages/MapsPage'
import MapDetailPage from './pages/MapDetailPage'
import RanksPage from './pages/RanksPage'
import ComparePage from './pages/ComparePage'
import FavoritesPage from './pages/FavoritesPage'
import NotFoundPage from './pages/NotFoundPage'

/** All client-side routes. Every page is rendered inside <Layout /> (navbar + footer). */
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />

        <Route path="agents" element={<AgentsPage />} />
        <Route path="agents/:id" element={<AgentDetailPage />} />

        <Route path="weapons" element={<WeaponsPage />} />
        <Route path="weapons/:id" element={<WeaponDetailPage />} />

        <Route path="maps" element={<MapsPage />} />
        <Route path="maps/:id" element={<MapDetailPage />} />

        <Route path="ranks" element={<RanksPage />} />
        <Route path="compare" element={<ComparePage />} />
        <Route path="favorites" element={<FavoritesPage />} />

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
