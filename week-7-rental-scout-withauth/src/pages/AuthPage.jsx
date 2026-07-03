import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'

function AuthPage({ mode, onAuth }) {
  const navigate = useNavigate()
  const isSignup = mode === 'signup'
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  })
  const [error, setError] = useState('')

  function handleChange(event) {
    const { name, value } = event.target
    setFormData({ ...formData, [name]: value })
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (isSignup && !formData.name.trim()) {
      setError('Name is required.')
      return
    }

    if (!formData.email.trim() || !formData.password.trim()) {
      setError('Email and password are required.')
      return
    }

    if (formData.password.length < 6) {
      setError('Password should be at least 6 characters for this practice task.')
      return
    }

    onAuth({
      name: isSignup ? formData.name.trim() : formData.email.split('@')[0],
      email: formData.email.trim(),
    })

    navigate('/saved')
  }

  return (
    <section className="page-section auth-page">
      <div className="page-heading">
        <p className="eyebrow">Day 31 auth starter</p>
        <h1>{isSignup ? 'Create your Rental Scout account' : 'Login to Rental Scout'}</h1>
        <p>
          This starter teaches current user state. Password hashing and real backend auth come after this checkpoint.
        </p>
      </div>

      <form className="auth-card" onSubmit={handleSubmit}>
        {isSignup && (
          <label>
            Name
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your name"
            />
          </label>
        )}

        <label>
          Email
          <input
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="you@example.com"
          />
        </label>

        <label>
          Password
          <input
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="At least 6 characters"
          />
        </label>

        {error && <p className="form-error">{error}</p>}

        <button className="button primary" type="submit">
          {isSignup ? 'Create account' : 'Login'}
        </button>

        <p className="auth-switch">
          {isSignup ? 'Already have an account?' : 'Need an account?'}{' '}
          <Link to={isSignup ? '/login' : '/signup'}>
            {isSignup ? 'Login' : 'Signup'}
          </Link>
        </p>
      </form>
    </section>
  )
}

export default AuthPage
