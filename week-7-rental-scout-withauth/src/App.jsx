import { useState } from 'react'
import { Link, NavLink, Route, Routes } from 'react-router-dom'
import { rentals } from './data/rentals'
import BrowsePage from './pages/BrowsePage'
import DetailPage from './pages/DetailPage'
import SavedPage from './pages/SavedPage'
import ApplyPage from './pages/ApplyPage'
import AuthPage from './pages/AuthPage'
import './App.css'

function getSavedUser() {
  const savedUser = localStorage.getItem('rentalScoutUser')

  if (!savedUser) {
    return null
  }

  return JSON.parse(savedUser)
}

function App() {
  const [currentUser, setCurrentUser] = useState(getSavedUser)
  const [savedIds, setSavedIds] = useState([])
  const [authNotice, setAuthNotice] = useState('')

  function handleAuth(user) {
    localStorage.setItem('rentalScoutUser', JSON.stringify(user))
    setCurrentUser(user)
    setAuthNotice('')
  }

  function handleLogout() {
    localStorage.removeItem('rentalScoutUser')
    setCurrentUser(null)
    setSavedIds([])
    setAuthNotice('You have logged out.')
  }

  function toggleSaved(id) {
    if (!currentUser) {
      setAuthNotice('Login or create an account to save rentals.')
      return
    }

    setAuthNotice('')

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
            <small>Private saved listings starter.</small>
          </span>
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          <NavLink to="/">Browse</NavLink>
          <NavLink to="/saved">Saved ({savedIds.length})</NavLink>
          {currentUser ? (
            <button className="button" type="button" onClick={handleLogout}>
              Logout
            </button>
          ) : (
            <>
              <NavLink to="/login">Login</NavLink>
              <NavLink to="/signup">Signup</NavLink>
            </>
          )}
        </nav>
      </header>

      {authNotice && <p className="auth-notice">{authNotice}</p>}

      {currentUser && (
        <section className="user-strip">
          <span>Current user</span>
          <strong>{currentUser.name}</strong>
          <small>{currentUser.email}</small>
        </section>
      )}

      <main>
        <Routes>
          <Route
            path="/"
            element={
              <BrowsePage
                rentals={rentals}
                savedIds={savedIds}
                onToggleSaved={toggleSaved}
                currentUser={currentUser}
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
              currentUser ? (
                <SavedPage
                  rentals={rentals}
                  savedIds={savedIds}
                  onToggleSaved={toggleSaved}
                />
              ) : (
                <section className="page-section">
                  <div className="auth-required">
                    <p className="eyebrow">Protected page</p>
                    <h1>Login to view saved rentals</h1>
                    <p>Day 31 concept: this page needs a current user before private data should be shown.</p>
                    <Link className="button primary" to="/login">Login</Link>
                  </div>
                </section>
              )
            }
          />
          <Route path="/apply/:id" element={<ApplyPage rentals={rentals} />} />
          <Route path="/login" element={<AuthPage mode="login" onAuth={handleAuth} />} />
          <Route path="/signup" element={<AuthPage mode="signup" onAuth={handleAuth} />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
