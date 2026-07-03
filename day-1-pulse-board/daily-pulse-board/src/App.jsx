import { useState } from 'react'
import './App.css'

function PulseButton({ label, emoji, isSelected, onPick }) {
  return (
    <button
      type="button"
      className={isSelected ? 'pulse-button selected' : 'pulse-button'}
      onClick={onPick}
    >
      <span>{emoji}</span>
      {label}
    </button>
  )
}

function App() {
  const [mood, setMood] = useState('Focused')
  const [energy, setEnergy] = useState('Medium')

  const message =
    energy === 'High'
      ? 'Great! Pick one important task and start strong.'
      : 'Nice. Keep the plan simple and take one step now.'

  return (
    <main className="app">
      <section className="board">
        <p className="eyebrow">Day 1 React Project</p>
        <h1>Daily Pulse Board</h1>
        <p className="intro">
          Choose your mood and energy. React will update the page when you click.
        </p>

        <div className="section">
          <h2>How do you feel?</h2>
          <div className="button-row">
            <PulseButton
              label="Focused"
              emoji="🎯"
              isSelected={mood === 'Focused'}
              onPick={() => setMood('Focused')}
            />
            <PulseButton
              label="Calm"
              emoji="🌿"
              isSelected={mood === 'Calm'}
              onPick={() => setMood('Calm')}
            />
            <PulseButton
              label="Tired"
              emoji="☕"
              isSelected={mood === 'Tired'}
              onPick={() => setMood('Tired')}
            />
          </div>
        </div>

        <div className="section">
          <h2>Energy level</h2>
          <div className="button-row">
            <PulseButton
              label="Low"
              emoji="1"
              isSelected={energy === 'Low'}
              onPick={() => setEnergy('Low')}
            />
            <PulseButton
              label="Medium"
              emoji="2"
              isSelected={energy === 'Medium'}
              onPick={() => setEnergy('Medium')}
            />
            <PulseButton
              label="High"
              emoji="3"
              isSelected={energy === 'High'}
              onPick={() => setEnergy('High')}
            />
          </div>
        </div>

        <div className="summary">
          <p>Today you are feeling</p>
          <strong>
            {mood} with {energy} energy
          </strong>
          <p>{message}</p>
        </div>
      </section>
    </main>
  )
}

export default App
