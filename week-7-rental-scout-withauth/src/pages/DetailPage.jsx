import { Link, useParams } from 'react-router-dom'

function DetailPage({ rentals, savedIds, onToggleSaved }) {
  const { id } = useParams()
  const rental = rentals.find((item) => item.id === id)

  if (!rental) {
    return (
      <section className="page-section">
        <div className="empty-state">
          <h1>Rental not found</h1>
          <Link className="button primary" to="/">
            Back to browse
          </Link>
        </div>
      </section>
    )
  }

  const isSaved = savedIds.includes(rental.id)

  return (
    <section className="page-section detail-layout">
      <img className="detail-image" src={rental.image} alt={rental.title} />

      <div className="detail-panel">
        <p className="eyebrow">
          {rental.city} • {rental.type}
        </p>
        <h1>{rental.title}</h1>
        <p className="rent">Rs. {rental.rent.toLocaleString('en-IN')} / month</p>
        <p>{rental.description}</p>

        <div className="tag-list">
          {rental.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <div className="card-actions">
          <Link className="button primary" to={`/apply/${rental.id}`}>
            Start inquiry
          </Link>
          <button className="button" type="button" onClick={() => onToggleSaved(rental.id)}>
            {isSaved ? 'Remove saved' : 'Save rental'}
          </button>
        </div>
      </div>
    </section>
  )
}

export default DetailPage
