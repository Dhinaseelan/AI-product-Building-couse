import { useState } from 'react'
import './App.css'

const starterPlaylists = [
  {
    id: 1,
    name: 'Rainy Day Lo-fi',
    mood: 'Soft beats for focused coding',
    tag: 'Focus',
    color: '#2563eb',
    votes: 0,
  },
  {
    id: 2,
    name: 'Neon Pop Drive',
    mood: 'Bright songs for high energy',
    tag: 'Energy',
    color: '#db2777',
    votes: 0,
  },
  {
    id: 3,
    name: 'Midnight Indie',
    mood: 'Warm guitars and late night vocals',
    tag: 'Chill',
    color: '#7c3aed',
    votes: 0,
  },
  {
    id: 4,
    name: 'Gym Mode',
    mood: 'Heavy drops for workout power',
    tag: 'Workout',
    color: '#ea580c',
    votes: 0,
  },
]

function PlaylistCard({ playlist, isLeading, onVote }) {
  return (
    <article
      className={isLeading ? 'playlist-card leader' : 'playlist-card'}
      style={{ borderTopColor: playlist.color }}
    >
      <div className="card-top">
        <span className="playlist-tag">{playlist.tag}</span>
        {isLeading && <span className="leader-badge">Leading</span>}
      </div>

      <div className="playlist-info">
        <h2>{playlist.name}</h2>
        <p>{playlist.mood}</p>
      </div>

      <div className="vote-row">
        <div>
          <strong>{playlist.votes}</strong>
          <span> votes</span>
        </div>
        <button type="button" onClick={() => onVote(playlist.id)}>
          Vote
        </button>
      </div>
    </article>
  )
}

function ResultRow({ playlist, totalVotes, isLeading }) {
  const votePercent = totalVotes === 0 ? 0 : Math.round((playlist.votes / totalVotes) * 100)

  return (
    <div className="result-row">
      <div className="result-info">
        <span>{playlist.name}</span>
        <strong>{votePercent}%</strong>
      </div>
      <div className="progress-track">
        <div
          className={isLeading ? 'progress-fill leading' : 'progress-fill'}
          style={{
            width: `${votePercent}%`,
            backgroundColor: playlist.color,
          }}
        ></div>
      </div>
    </div>
  )
}

function App() {
  const [playlists, setPlaylists] = useState(starterPlaylists)

  const totalVotes = playlists.reduce((total, playlist) => total + playlist.votes, 0)
  const topVotes = Math.max(...playlists.map((playlist) => playlist.votes))
  const leaders = playlists.filter((playlist) => playlist.votes === topVotes)
  const hasVotes = topVotes > 0
  const isTie = leaders.length > 1

  function handleVote(id) {
    const updatedPlaylists = playlists.map((playlist) => {
      if (playlist.id === id) {
        return { ...playlist, votes: playlist.votes + 1 }
      }

      return playlist
    })

    setPlaylists(updatedPlaylists)
  }

  return (
    <main className="app">
      <section className="hero-panel">
        <div className="intro">
          <p className="label">Playlist Duel</p>
          <h1>Pick the playlist that wins the crowd.</h1>
          <p className="subtitle">
            Vote between four music moods and watch the live leader update.
          </p>
        </div>

        <div className="stat-card">
          <span>Total votes</span>
          <strong>{totalVotes}</strong>
        </div>
      </section>

      <section className="duel-grid">
        {playlists.map((playlist) => (
          <PlaylistCard
            key={playlist.id}
            playlist={playlist}
            isLeading={hasVotes && !isTie && playlist.id === leaders[0].id}
            onVote={handleVote}
          />
        ))}
      </section>

      <section className="leader-board">
        <div className="result-heading">
          <div>
            <p className="label">Live result</p>
            {!hasVotes && <h2>No votes yet</h2>}
            {hasVotes && isTie && <h2>It is a tie right now</h2>}
            {hasVotes && !isTie && <h2>{leaders[0].name} is leading</h2>}
          </div>
          <span>{totalVotes} total votes</span>
        </div>

        <div className="results-list">
          {playlists.map((playlist) => (
            <ResultRow
              key={playlist.id}
              playlist={playlist}
              totalVotes={totalVotes}
              isLeading={hasVotes && !isTie && playlist.id === leaders[0].id}
            />
          ))}
        </div>
      </section>
    </main>
  )
}

export default App
