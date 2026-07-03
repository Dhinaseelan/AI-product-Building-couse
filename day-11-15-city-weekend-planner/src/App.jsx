import { places } from "./data/places";
import "./App.css";
import { useState, useEffect } from "react";

function App() {
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem("notes");
    return savedNotes ? JSON.parse(savedNotes) : {};
  });
  const [savedPlaceIds, setSavedPlaceIds] = useState(() => {
    const saved = localStorage.getItem("savedPlaceIds");
    return saved ? JSON.parse(saved) : [];
  });
  const [sortBy, setSortBy] = useState("recommended");
  const [selectCategory, setselectCategory] = useState("All");
  const [searchText, setSearchText] = useState("");
  const categories = [
    "All",
    "Food",
    "Outdoor",
    "Art",
    "shopping",
    "family",
    "Nightlife",
  ];
  const resetfilter = () => {
    setselectCategory("All");
    setSearchText("");
  };

  const filteredPlaces = places.filter((place) => {
    const matchesSearch =
      place.name.toLocaleLowerCase().includes(searchText.toLocaleLowerCase()) ||
      place.area.toLocaleLowerCase().includes(searchText.toLocaleLowerCase()) ||
      place.description
        .toLocaleLowerCase()
        .includes(searchText.toLocaleLowerCase());
    const matchesCategory =
      selectCategory === "All" ||
      place.category.toLocaleLowerCase() === selectCategory.toLocaleLowerCase();
    return matchesSearch && matchesCategory;
  });
  const sortedPlace = [...filteredPlaces].sort((a, b) => {
    if (sortBy === "rating") {
      return b.rating - a.rating;
    }
    if (sortBy === "name") {
      return a.name.localeCompare(b.name);
    }
    return 0;
  });
  const savedPlaces = places.filter((place) =>
    savedPlaceIds.includes(place.id),
  );
  function updateNote(placeId, noteText) {
    setNotes({
      ...notes,
      [placeId]: noteText,
    });
  }
  function toggleSavedPlace(placeId) {
    if (savedPlaceIds.includes(placeId)) {
      setSavedPlaceIds(savedPlaceIds.filter((id) => id !== placeId));
    } else {
      setSavedPlaceIds([...savedPlaceIds, placeId]);
    }
  }
  useEffect(() => {
    localStorage.setItem("savedPlaceIds", JSON.stringify(savedPlaceIds));
  }, [savedPlaceIds]);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  return (
    <main className="app">
      <header className="app-header">
        <p className="eyebrow">City Weekend Planner</p>
        <h1>Find a good place for your weekend</h1>
        <p className="intro">
          Browse local places first. Next, you will add search and category
          filters.
        </p>
      </header>

      <section className="summary">
        <p>
          Showing {filteredPlaces.length} of {places.length} weekend ideas
        </p>
      </section>
      <section className="">
        <input
          className="search-input"
          type="text"
          placeholder="Search places..."
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />
        <div className="category-filters">
          {categories.map((category) => (
            <button
              className={
                selectCategory === category
                  ? "filter-button active"
                  : "filter-button"
              }
              key={category}
              onClick={() => {
                setselectCategory(category);
              }}
            >
              {category}
            </button>
          ))}
          <select
            className="sort-select"
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
          >
            <option value="recommended">Recommended</option>
            <option value="rating">Highest Rating</option>
            <option value="name">Name A-Z</option>
          </select>
        </div>

        <button className="reset-button" onClick={resetfilter}>
          Reset
        </button>
      </section>
      <p>{savedPlaceIds.length} places saved for the weekend</p>
      <section className="saved-section">
        <h2>My Weekend Plan</h2>
        <p>{savedPlaces.length} places saved</p>

        {savedPlaces.length === 0 ? (
          <p>No saved places yet.</p>
        ) : (
          savedPlaces.map((place) => (
            <div key={place.id}>
              <p>{place.name}</p>

              <input
                type="text"
                placeholder="Add a note..."
                value={notes[place.id] || ""}
                onChange={(event) => updateNote(place.id, event.target.value)}
              />
            </div>
          ))
        )}
      </section>
      <section className="places-grid" aria-label="Weekend places">
        <section className="places-grid" aria-label="Weekend places">
          {sortedPlace.length === 0 ? (
            <div className="empty-state">
              <h2>No places found</h2>
              <p>Try another search or category.</p>
            </div>
          ) : (
            sortedPlace.map((place) => (
              <article className="place-card" key={place.id}>
                <div className="card-top">
                  <span className="category-badge">{place.category}</span>
                  <span className="rating">Rating {place.rating}</span>
                </div>
                <h2>{place.name}</h2>
                <p className="area">{place.area}</p>
                <p>{place.description}</p>

                <div className="card-footer">
                  <span>{place.price}</span>
                  <span>{place.bestTime}</span>
                </div>
                <button
                  className={
                    savedPlaceIds.includes(place.id)
                      ? "save-button saved"
                      : "save-button"
                  }
                  onClick={() => toggleSavedPlace(place.id)}
                >
                  {savedPlaceIds.includes(place.id) ? "Saved" : "Save"}
                </button>
              </article>
            ))
          )}
        </section>
      </section>
    </main>
  );
}

export default App;
