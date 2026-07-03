import { useState } from "react";
import RentalCard from "../components/RentalCard";

function BrowsePage({ rentals, savedIds, onToggleSaved, onAddRental }) {
  const [city, setCity] = useState("All");
  const [type, setType] = useState("All");
  const [maxRent, setMaxRent] = useState("");
  const [bedrooms, setBedrooms] = useState("All");
  const [searchText, setSearchText] = useState("");
  const [newRental, setNewRental] = useState({
    title: "",
    city: "",
    type: "Apartment",
    rent: "",
    bedrooms: "1",
    description: "",
  });
  const [formMessage, setFormMessage] = useState("");

  function updateNewRental(event) {
    const { name, value } = event.target;
    setNewRental({
      ...newRental,
      [name]: value,
    });
  }

  async function handleAddRental(event) {
    event.preventDefault();
    setFormMessage("");

    try {
      await onAddRental(newRental);
      setNewRental({
        title: "",
        city: "",
        type: "Apartment",
        rent: "",
        bedrooms: "1",
        description: "",
      });
      setFormMessage("Rental added.");
    } catch (error) {
      setFormMessage("Could not add rental. Check the backend terminal.");
    }
  }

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

      <form className="add-rental-form" onSubmit={handleAddRental}>
        <h2>Add a rental</h2>
        <label>
          Title
          <input
            name="title"
            type="text"
            value={newRental.title}
            onChange={updateNewRental}
          />
        </label>
        <label>
          City
          <input
            name="city"
            type="text"
            value={newRental.city}
            onChange={updateNewRental}
          />
        </label>
        <label>
          Type
          <select
            name="type"
            value={newRental.type}
            onChange={updateNewRental}
          >
            <option>Apartment</option>
            <option>Studio</option>
            <option>House</option>
          </select>
        </label>
        <label>
          Rent
          <input
            name="rent"
            type="number"
            value={newRental.rent}
            onChange={updateNewRental}
          />
        </label>
        <label>
          Bedrooms
          <select
            name="bedrooms"
            value={newRental.bedrooms}
            onChange={updateNewRental}
          >
            <option>1</option>
            <option>2</option>
            <option>3</option>
          </select>
        </label>
        <label>
          Description
          <textarea
            name="description"
            rows="3"
            value={newRental.description}
            onChange={updateNewRental}
          />
        </label>
        <button className="button primary" type="submit">
          Add rental
        </button>
        {formMessage && <p className="rent">{formMessage}</p>}
      </form>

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
