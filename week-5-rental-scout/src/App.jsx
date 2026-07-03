import { useState, useEffect } from 'react'
import { Link, NavLink, Route, Routes } from 'react-router-dom'
import BrowsePage from './pages/BrowsePage'
import DetailPage from './pages/DetailPage'
import SavedPage from './pages/SavedPage'
import ApplyPage from './pages/ApplyPage'
import './App.css'

const API_BASE_URL = 'http://localhost:3001/api'

function App() {
  const [savedIds, setSavedIds] = useState([])
  const [rentals, setRentals] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [theme, setTheme] = useState('dark')

  useEffect(() => {
    fetch(`${API_BASE_URL}/rentals`)
      .then((res) => res.json())
      .then((data) => {
        setRentals(data)
        setIsLoading(false)
      })
  }, [])
  function toggleSaved(id) {
    if (savedIds.includes(id)) {
      setSavedIds(savedIds.filter((savedId) => savedId !== id))
    } else {
      setSavedIds([...savedIds, id])
    }
  } function handleChange(event) {
    const { name, value, type, checked } = event.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  }

  async function addRental(formData) {
    const response = await fetch(`${API_BASE_URL}/rentals`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    })

    if (!response.ok) {
      throw new Error('Could not add rental')
    }

    const newRental = await response.json()
    setRentals([...rentals, newRental])
  }

  if (isLoading) {
    return <p>Loading rentals...</p>
  }
  return (
    <div className={`app-shell ${theme === 'light' ? 'light-theme' : 'dark-theme'}`}>
      <video className="background-video" autoPlay muted loop playsInline>
        <source src="/rental-bg.mp4" type="video/mp4" />
      </video>
      <div className="background-overlay"></div>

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
          <button
            className="theme-toggle"
            type="button"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label="Toggle color theme"
          >
            <span className="toggle-track">
              <span className="toggle-thumb"></span>
            </span>
            <span>{theme === 'dark' ? 'Light mode' : 'Dark mode'}</span>
          </button>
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
                onAddRental={addRental}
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
