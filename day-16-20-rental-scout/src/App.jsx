import { useState } from 'react'
import { Link, NavLink, Route, Routes } from 'react-router-dom'
import { rentals } from './data/rentals'
import BrowsePage from './pages/BrowsePage'
import DetailPage from './pages/DetailPage'
import SavedPage from './pages/SavedPage'
import ApplyPage from './pages/ApplyPage'
import './App.css'

function App() {
  const [savedIds, setSavedIds] = useState([])

  function toggleSaved(id) {
    if (savedIds.includes(id)) {
      setSavedIds(savedIds.filter((savedId) => savedId !== id))
    } else {
      setSavedIds([...savedIds, id])
    }
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <Link className="brand" to="/">
          <span className="brand-mark">RS</span>
          <span>
            <strong>Rental Scout</strong>
            <small>Find homes that match your shortlist.</small>
          </span>
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          <NavLink to="/">Browse</NavLink>
          <NavLink to="/saved">Saved ({savedIds.length})</NavLink>
        </nav>
      </header>

      <main>
        <Routes>
          <Route
            path="/"
            element={
              <BrowsePage
                rentals={rentals}
                savedIds={savedIds}
                onToggleSaved={toggleSaved}
              />
            }
          />
          <Route
            path="/rentals/:id"
            element={
              <DetailPage
                rentals={rentals}
                savedIds={savedIds}
                onToggleSaved={toggleSaved}
              />
            }
          />
          <Route
            path="/saved"
            element={
              <SavedPage
                rentals={rentals}
                savedIds={savedIds}
                onToggleSaved={toggleSaved}
              />
            }
          />
          <Route path="/apply/:id" element={<ApplyPage rentals={rentals} />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
