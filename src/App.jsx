import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'

const Home = lazy(() => import('./pages/Home.jsx'))
const Characters = lazy(() => import('./pages/Characters.jsx'))
const CharacterDetail = lazy(() => import('./pages/CharacterDetail.jsx'))
const Episodes = lazy(() => import('./pages/Episodes.jsx'))
const EpisodeDetail = lazy(() => import('./pages/EpisodeDetail.jsx'))
const Locations = lazy(() => import('./pages/Locations.jsx'))
const LocationDetail = lazy(() => import('./pages/LocationDetail.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))

function App() {
  return (
    <div className="is-flex is-flex-direction-column" style={{ minHeight: '100vh' }}>
      <Navbar />

      <main className="is-flex-grow-1">
        <Suspense fallback={<div className="has-text-centered has-text-white is-size-4" style={{ marginTop: '3rem' }}>Cargando...</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/characters" element={<Characters />} />
            <Route path="/characters/:id" element={<CharacterDetail />} />
            <Route path="/episodes" element={<Episodes />} />
            <Route path="/episodes/:id" element={<EpisodeDetail />} />
            <Route path="/locations" element={<Locations />} />
            <Route path="/locations/:id" element={<LocationDetail />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />
    </div>
  )
}

export default App
