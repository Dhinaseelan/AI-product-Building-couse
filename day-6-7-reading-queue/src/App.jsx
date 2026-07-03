import { useState } from "react";
import "./App.css";

const starterBooks = [
  {
    id: 1,
    title: "Atomic Habits",
    author: "James Clear",
    status: "Reading",
    genre: "Self-help",
    notes: "Read 10 pages each day.",
  },
  {
    id: 2,
    title: "Deep Work",
    author: "Cal Newport",
    status: "Want to read",
    genre: "Productivity",
    notes: "Start after finishing current book.",
  },
];

const statusOptions = ["Want to read", "Reading", "Finished"];
const genreOptions = ["Self-help", "Productivity", "Fantasy", "Science Fiction", "Drama"];

function App() {
  const [books, setBooks] = useState(starterBooks);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [notes, setNotes] = useState("");
  const [filter, setFilter] = useState("All");
  const [genre, setGenre] = useState("");
  const [genreFilter, setGenreFilter] = useState("All");
  const [editingId, setEditingId] = useState(null);

  const editingBook = books.find((book) => book.id === editingId);
  const availableGenres = [
    ...new Set(books.map((book) => book.genre).filter(Boolean)),
  ];
  const visibleBooks = books.filter((book) => {
    const statusMatches = filter === "All" || book.status === filter;
    const genreMatches = genreFilter === "All" || book.genre === genreFilter;

    return statusMatches && genreMatches;
  });
  const hasActiveFilters = filter !== "All" || genreFilter !== "All";

  const readingCount = books.filter((book) => book.status === "Reading").length;
  const finishedCount = books.filter(
    (book) => book.status === "Finished",
  ).length;

  function handleSubmit(event) {
    event.preventDefault();

    if (title.trim() === "" || author.trim() === "") {
      return;
    }

    if (editingId) {
      setBooks(
        books.map((book) =>
          book.id === editingId
            ? {
                ...book,
                title: title.trim(),
                author: author.trim(),
                genre: genre.trim(),
                notes,
              }
            : book,
        ),
      );
      setEditingId(null);
    } else {
      const newBook = {
        id: Date.now(),
        title: title.trim(),
        author: author.trim(),
        genre: genre.trim(),
        status: "Want to read",
        notes,
      };

      setBooks([newBook, ...books]);
    }

    setTitle("");
    setAuthor("");
    setGenre("");
    setNotes("");
  }

  function startEdit(book) {
    setEditingId(book.id);
    setTitle(book.title);
    setAuthor(book.author);
    setGenre(book.genre || "");
    setNotes(book.notes);
  }

  function cancelEdit() {
    setEditingId(null);
    setTitle("");
    setAuthor("");
    setGenre("");
    setNotes("");
  }

  function updateStatus(id, nextStatus) {
    setBooks(
      books.map((book) =>
        book.id === id ? { ...book, status: nextStatus } : book,
      ),
    );
  }

  function removeBook(id) {
    setBooks(books.filter((book) => book.id !== id));
  }

  return (
    <main className="app">
      <section className="top-bar">
        <div>
          <p className="eyebrow">Day 6-7 project</p>
          <h1>Reading Queue</h1>
        </div>
        <div className="stats" aria-label="Reading summary">
          <span>{books.length} total</span>
          <span>{readingCount} reading</span>
          <span>{finishedCount} finished</span>
        </div>
      </section>

      <section className="workspace">
        <form className="book-form" onSubmit={handleSubmit}>
          <h2>{editingBook ? "Update book" : "Add a book"}</h2>

          <label>
            Book title
            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Example: The Psychology of Money"
            />
          </label>

          <label>
            Author
            <input
              value={author}
              onChange={(event) => setAuthor(event.target.value)}
              placeholder="Example: Morgan Housel"
            />
          </label>
          <label>
            Genre
            <select
              value={genre}
              onChange={(event) => setGenre(event.target.value)}
            >
              <option value="">Select genre</option>
              {genreOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <label>
            Notes
            <textarea
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Write your reading plan or thoughts"
              rows="4"
            />
          </label>

          <div className="form-actions">
            <button type="submit">
              {editingBook ? "Save changes" : "Add item"}
            </button>
            {editingBook && (
              <button
                type="button"
                className="ghost-button"
                onClick={cancelEdit}
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        <section className="queue">
          <div className="filter-row">
            {["All", ...statusOptions].map((status) => (
              <button
                key={status}
                type="button"
                className={filter === status ? "active" : ""}
                onClick={() => setFilter(status)}
              >
                {status}
              </button>
            ))}
            <select
              aria-label="Filter by genre"
              value={genreFilter}
              onChange={(event) => setGenreFilter(event.target.value)}
            >
              <option value="All">All genres</option>
              {availableGenres.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          {visibleBooks.length === 0 ? (
            <p className="empty">
              {hasActiveFilters
                ? "No books match these filters."
                : "No books in this list yet."}
            </p>
          ) : (
            <div className="book-list">
              {visibleBooks.map((book) => (
                <article className="book-card" key={book.id}>
                  <div>
                    <h2>{book.title}</h2>
                    <p className="author">by {book.author}</p>
                    <p>{book.genre}</p>
                  </div>

                  <label>
                    Progress
                    <select
                      value={book.status}
                      onChange={(event) =>
                        updateStatus(book.id, event.target.value)
                      }
                    >
                      {statusOptions.map((status) => (
                        <option key={status}>{status}</option>
                      ))}
                    </select>
                  </label>

                  <p className="notes">{book.notes || "No notes added yet."}</p>

                  <div className="card-actions">
                    <button type="button" onClick={() => startEdit(book)}>
                      Edit
                    </button>
                    <button
                      type="button"
                      className="danger-button"
                      onClick={() => removeBook(book.id)}
                    >
                      Remove
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </section>
    </main>
  );
}

export default App;
