import { Link } from 'react-router-dom'

function RentalCard({ rental, isSaved, onToggleSaved, currentUser }) {
  return (
    <article className="rental-card">
      <img src={rental.image} alt={rental.title} />

      <div className="card-body">
        <div>
          <p className="eyebrow">
            {rental.city} - {rental.type}
          </p>
          <h2>{rental.title}</h2>
          <p className="rent">Rs. {rental.rent.toLocaleString('en-IN')} / month</p>
        </div>

        <p>{rental.bedrooms} bedroom rental with {rental.tags[0].toLowerCase()}.</p>

        <div className="tag-list">
          {rental.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <div className="card-actions">
          <Link className="button primary" to={`/rentals/${rental.id}`}>
            View details
          </Link>
          <button className="button" type="button" onClick={() => onToggleSaved(rental.id)}>
            {isSaved ? 'Saved' : currentUser ? 'Save' : 'Login to save'}
          </button>
        </div>
      </div>
    </article>
  )
}

export default RentalCard
