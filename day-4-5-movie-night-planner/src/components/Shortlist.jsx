function Shortlist({ movies, onRemove }) {
  return (
    <aside className="shortlist">
      <h2>Tonight's Shortlist {movies.length}</h2>

      {movies.length === 0 ? (
        <p className="empty-state">Pick a movie to start your plan.</p>
      ) : (
        <ul>
          {movies.map((movie) => (
            <li key={movie.id}>
              <span>{movie.title}</span>
              <button type="button" onClick={() => onRemove(movie)}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </aside>
  )
}

export default Shortlist
