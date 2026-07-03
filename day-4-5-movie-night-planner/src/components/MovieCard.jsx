function MovieCard({ movie, isPicked, onToggleShortlist }) {
  return (
    <article className="movie-card">
      <div>
        <p className="tag">{movie.genre}</p>
        <h3>{movie.title}</h3>
        <p>
          {movie.mood} mood | {movie.time}
        </p>
      </div>

      <button
        className={isPicked ? "favorite-button is-picked" : "favorite-button"}
        type="button"
        onClick={() => onToggleShortlist(movie)}
      >
        <span aria-hidden="true">{isPicked ? "♥" : "♡"}</span>
        {isPicked ? "Favorited" : "Add favorite"}
      </button>
    </article>
  )
}

export default MovieCard
