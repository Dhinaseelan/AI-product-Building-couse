function FilterBar({
  searchText,
  selectedGenre,
  selectedMood,
  genres,
  moods,
  onSearchChange,
  onGenreChange,
  onMoodChange,
  onResetFilters,
}) {
  return (
    <section className="filter-bar">
      <label>
        Search movie
        <input
          type="text"
          value={searchText}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Try Spider-Man"
        />
      </label>
      
      <label>
        Genre
        <select
          value={selectedGenre}
          onChange={(event) => onGenreChange(event.target.value)}
        >
          {genres.map((genre) => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>
      </label>

      <label>
        Mood
        <select
          value={selectedMood}
          onChange={(event) => onMoodChange(event.target.value)}
        >
          {moods.map((mood) => (
            <option key={mood} value={mood}>
              {mood}
            </option>
          ))}
        </select>
      </label>

      <button className="reset-button" type="button" onClick={onResetFilters}>
        Reset filters
      </button>
    
    </section>
  )
}

export default FilterBar
