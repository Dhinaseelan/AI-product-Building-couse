import { useState } from "react";
import "./App.css";
import FilterBar from "./components/FilterBar";
import MovieCard from "./components/MovieCard";
import Shortlist from "./components/Shortlist";

const movies = [
  {
    id: 1,
    title: "Spider-Man: Into the Spider-Verse",
    genre: "Animation",
    mood: "Fun",
    time: "117 min",
  },
  {
    id: 2,
    title: "The Martian",
    genre: "Sci-Fi",
    mood: "Smart",
    time: "144 min",
  },
  {
    id: 3,
    title: "Paddington 2",
    genre: "Comedy",
    mood: "Cozy",
    time: "103 min",
  },
  {
    id: 4,
    title: "Black Panther",
    genre: "Action",
    mood: "Epic",
    time: "134 min",
  },
  {
    id: 5,
    title: "Inception",
    genre: "Sci-Fi",
    mood: "Mind-Bending",
    time: "148 min",
  },
  {
    id: 6,
    title: "The Dark Knight",
    genre: "Action",
    mood: "Intense",
    time: "152 min",
  },
  {
    id: 7,
    title: "Interstellar",
    genre: "Sci-Fi",
    mood: "Epic",
    time: "169 min",
  },
  {
    id: 8,
    title: "Gladiator",
    genre: "Historical Drama",
    mood: "Heroic",
    time: "155 min",
  },
  {
    id: 9,
    title: "Avengers: Endgame",
    genre: "Action",
    mood: "Emotional",
    time: "181 min",
  },
  {
    id: 10,
    title: "The Matrix",
    genre: "Sci-Fi",
    mood: "Revolutionary",
    time: "136 min",
  },
  {
    id: 11,
    title: "Jurassic Park",
    genre: "Adventure",
    mood: "Thrilling",
    time: "127 min",
  },
  {
    id: 12,
    title: "Titanic",
    genre: "Romance",
    mood: "Tragic",
    time: "195 min",
  },
  {
    id: 13,
    title: "Mad Max: Fury Road",
    genre: "Action",
    mood: "Chaotic",
    time: "120 min",
  },
  {
    id: 14,
    title: "The Lord of the Rings: The Fellowship of the Ring",
    genre: "Fantasy",
    mood: "Epic",
    time: "178 min",
  },
];

function App() {
  const [searchText, setSearchText] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [shortlist, setShortlist] = useState([]);
  const [selectedMood, setSelectedMood] = useState("All");

  const genres = [
    "All",
    "Action",
    "Animation",
    "Comedy",
    "Sci-Fi",
    "Historical Drama",
    "Adventure",
    "Romance",
    "Fantasy",
  ];

  const moods = [
    "All",
    "Fun",
    "Smart",
    "Cozy",
    "Epic",
    "Mind-Bending",
    "Intense",
    "Heroic",
    "Emotional",
    "Revolutionary",
    "Thrilling",
    "Tragic",
    "Chaotic",
  ];
  const filteredMovies = movies.filter((movie) => {
    const matchesMood = selectedMood === "All" || movie.mood === selectedMood;
    const matchesSearch = movie.title
      .toLowerCase()
      .includes(searchText.toLowerCase());
    const matchesGenre =
      selectedGenre === "All" || movie.genre === selectedGenre;

    return matchesSearch && matchesGenre && matchesMood;
  });

  function handleToggleShortlist(movie) {
    const isAlreadyPicked = shortlist.some((item) => item.id === movie.id);

    if (isAlreadyPicked) {
      setShortlist(shortlist.filter((item) => item.id !== movie.id));
    } else {
      setShortlist([...shortlist, movie]);
    }
  }

  function handleResetFilters() {
    setSearchText("");
    setSelectedGenre("All");
    setSelectedMood("All");
  }

  return (
    <main className="app">
      <section className="hero">
        <p className="eyebrow">Day 5 React Challenge</p>
        <h1>Movie Night Planner</h1>
        <p className="intro">
          Search the movie list, filter by genre, and build a shortlist for
          tonight.
        </p>
      </section>

      <FilterBar
        searchText={searchText}
        selectedGenre={selectedGenre}
        selectedMood={selectedMood}
        genres={genres}
        moods={moods}
        onSearchChange={setSearchText}
        onGenreChange={setSelectedGenre}
        onMoodChange={setSelectedMood}
        onResetFilters={handleResetFilters}
      />

      <section className="layout">
        <div>
          <h2>Movie Options</h2>

          {filteredMovies.length === 0 ? (
            <p className="empty-state">No movies match your search.</p>
          ) : (
            <div className="movie-grid">
              {filteredMovies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  isPicked={shortlist.some((item) => item.id === movie.id)}
                  onToggleShortlist={handleToggleShortlist}
                />
              ))}
            </div>
          )}
        </div>

        <Shortlist movies={shortlist} onRemove={handleToggleShortlist} />
      </section>
    </main>
  );
}

export default App;
