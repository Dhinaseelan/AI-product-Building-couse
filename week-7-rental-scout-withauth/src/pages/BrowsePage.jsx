import { useState } from "react";
import RentalCard from "../components/RentalCard";

function BrowsePage({ rentals, savedIds, onToggleSaved }) {
  const [city, setCity] = useState("All");
  const [type, setType] = useState("All");
  const [maxRent, setMaxRent] = useState("");
  const [bedrooms, setBedrooms] = useState("All");
  const [searchText, setSearchText] = useState("");
  function resetFilters() {
    setCity("All");
    setType("All");
    setMaxRent("");
    setBedrooms("All");
    setSearchText('')
  }

  const cities = ["All", ...new Set(rentals.map((rental) => rental.city))];
  const types = ["All", ...new Set(rentals.map((rental) => rental.type))];

  const filteredRentals = rentals.filter((rental) => {
    const matchesSearch = rental.title
      .toLowerCase()
      .includes(searchText.toLowerCase());
    const matchesBedrooms =
      bedrooms === "All" || rental.bedrooms === Number(bedrooms);
    const matchesCity = city === "All" || rental.city === city;
    const matchesType = type === "All" || rental.type === type;
    const matchesRent = maxRent === "" || rental.rent <= Number(maxRent);

    return matchesCity && matchesType && matchesRent && matchesSearch && matchesBedrooms;
  });

  return (
    <section className="page-section">
      <div className="page-heading">
        <p className="eyebrow">Browse rentals</p>
        <h1>Find your next rental shortlist</h1>
        <p>
          Use simple filters, open detail pages, and save homes you want to
          compare.
        </p>
        <p className="rent">Saved rentals: {savedIds.length}</p>
        <p className="rent">Showing {filteredRentals.length} rentals</p>
      </div>

      <form className="filters">
        <label>
          Search
          <input
            type="text"
            placeholder="Search by title"
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
          />
        </label>
        <label>
          City
          <select
            value={city}
            onChange={(event) => setCity(event.target.value)}
          >
            {cities.map((cityName) => (
              <option key={cityName}>{cityName}</option>
            ))}
          </select>
        </label>
        <label>
          Bedrooms
          <select
            value={bedrooms}
            onChange={(event) => setBedrooms(event.target.value)}
          >
            <option>All</option>
            <option>1</option>
            <option>2</option>
            <option>3</option>
          </select>
        </label>

        <label>
          Type
          <select
            value={type}
            onChange={(event) => setType(event.target.value)}
          >
            {types.map((typeName) => (
              <option key={typeName}>{typeName}</option>
            ))}
          </select>
        </label>

        <label>
          Max rent
          <input
            type="number"
            placeholder="Example: 25000"
            value={maxRent}
            onChange={(event) => setMaxRent(event.target.value)}
          />
        </label>
      </form>

      {filteredRentals.length === 0 ? (
        <div className="empty-state">
          <h2>No rentals match these filters.</h2>
          <p>Try a different city, type, or rent limit.</p>
          <button
            className="button primary"
            type="button"
            onClick={resetFilters}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="rental-grid">
          {filteredRentals.map((rental) => (
            <RentalCard
              key={rental.id}
              rental={rental}
              isSaved={savedIds.includes(rental.id)}
              onToggleSaved={onToggleSaved}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default BrowsePage;
