import RentalCard from '../components/RentalCard'

function SavedPage({ rentals, savedIds, onToggleSaved }) {
  const savedRentals = rentals.filter((rental) => savedIds.includes(rental.id))

  return (
    <section className="page-section">
      <div className="page-heading">
        <p className="eyebrow">Saved rentals</p>
        <h1>Your shortlist</h1>
        <p>These are the rentals you saved while browsing.</p>
      </div>

      {savedRentals.length === 0 ? (
        <div className="empty-state">
          <h2>No saved rentals yet.</h2>
          <p>Go back to Browse and save one rental to test this flow.</p>
        </div>
      ) : (
        <div className="rental-grid">
          {savedRentals.map((rental) => (
            <RentalCard
              key={rental.id}
              rental={rental}
              isSaved={true}
              onToggleSaved={onToggleSaved}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default SavedPage
