import { useState } from 'react'
import './App.css'

const workshop = {
  title: 'Creative Coding Workshop',
  date: 'Saturday, June 6',
  time: '10:00 AM - 1:00 PM',
  location: 'Innovation Lab, Chennai',
  capacity: 25,
}

const sessions = [
  'React Basics',
  'UI Design Practice',     
  'Project Debugging Lab',
]

function App() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [session, setSession] = useState('')
  const [preference, setPreference] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [attendees, setAttendees] = useState([])
  const [count,setcount]=useState(0)
  

  const seatsLeft = workshop.capacity - attendees.length
  const ticketName = name || 'Your name'
  const ticketEmail = email || 'your.email@example.com'
  const ticketSession = session || 'Choose a session'
  
  function counter(){
    
  }
  function handleSubmit(event) {
    event.preventDefault()

    if (!name || !email || !session) {
      setError('Please fill name, email, and session before confirming.')
      setSuccess('')
      return
    }

    if (!email.includes('@')) {
      setError('Please enter a valid email address.')
      setSuccess('')
      return
    }

    if (seatsLeft === 0) {
      setError('Sorry, this workshop is full.')
      setSuccess('')
      return
    }

    const newAttendee = {
      name,
      email,
      session,
      preference,
    }

    setAttendees([...attendees, newAttendee])
    setSuccess(`RSVP confirmed for ${name}. The form is ready for the next attendee.`)
    setError('')
    setName('')
    setEmail('')
    setSession('')
    setPreference('')
  }

  function handleReset() {
    setName('')
    setEmail('')
    setSession('')
    setPreference('')
    setError('')
    setSuccess('')
  }

  return (
    <main className="app">

      <section className="intro">
      <button onClick={()=>setcount(count+1)}>{"hello"}</button>
        <p className="eyebrow">Workshop RSVP{count}</p>
        <h1>{workshop.title}</h1>
        <p>
          Sign up for the workshop and check your ticket preview before you
          attend.
        </p>
      </section>

      <section className="dashboard">
        <form className="rsvp-form" onSubmit={handleSubmit}>
          <h2>Attendee Details</h2>

          <label>
            Name
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Enter your name"
            />
          </label>

          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your email"
            />
          </label>

          <label>
            Session
            <select
              value={session}
              onChange={(event) => setSession(event.target.value)}
            >
              <option value="">Select a session</option>
              {sessions.map((sessionName) => (
                <option key={sessionName} value={sessionName}>
                  {sessionName}
                </option>
              ))}
            </select>
          </label>

          <label>
            Preferences
            <textarea
              value={preference}
              onChange={(event) => setPreference(event.target.value)}
              placeholder="Food preference, accessibility need, or question"
            />
          </label>

          {error && <p className="message error">{error}</p>}
          {success && <p className="message success">{success}</p>}

          <div className="actions">
            <button type="submit">Confirm RSVP</button>
            <button type="button" className="secondary" onClick={handleReset}>
              Reset
            </button>
          </div>
        </form>

        <section className="ticket" aria-label="Ticket preview">
          <div className="ticket-top">
            <p className="eyebrow">Ticket Preview</p>
            <span>{seatsLeft} seats left</span>
          </div>

          <h2>{ticketName}</h2>
          <p className="muted">{ticketEmail}</p>

          <div className="ticket-info">
            <p>
              <strong>Session</strong>
              {ticketSession}
            </p>
            <p>
              <strong>Date</strong>
              {workshop.date}
            </p>
            <p>
              <strong>Time</strong>
              {workshop.time}
            </p>
            <p>
              <strong>Location</strong>
              {workshop.location}
            </p>
          </div>

          <div className="barcode">QR</div>

          <p className="muted">
            {preference || 'Your preferences will appear here while typing.'}
          </p>
        </section>
      </section>

      <section className="organizer-panel">
        <div>
          <p className="eyebrow">Organizer View</p>
          <h2>Confirmed Attendees: {attendees.length}</h2>
        </div>

        {attendees.length === 0 ? (
          <p className="muted">No RSVPs yet.</p>
        ) : (
          <ul className="attendee-list">
            {attendees.map((attendee, index) => (
              <li key={`${attendee.email}-${index}`}>
                <strong>{attendee.name}</strong>
                <span>{attendee.session}</span>
                <span>{attendee.email}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  )
}

export default App
