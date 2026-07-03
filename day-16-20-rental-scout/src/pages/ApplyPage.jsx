import { useState } from "react";
import { Link, useParams } from "react-router-dom";

function ApplyPage({ rentals }) {
  const { id } = useParams();

  const rental = rentals.find((item) => item.id === id);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    moveInDate: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");
  function handleChange(event) {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (formData.message.length < 10) {
      setError("Message must be at least 10 characters.");
      return;
    }

    setError("");
    setIsSubmitted(true);
  }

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
    );
  }

  return (
    <section className="page-section form-layout">
      <div className="page-heading">
        <p className="eyebrow">Inquiry form</p>
        <h1>Apply for {rental.title}</h1>
        <p>
          Send a simple inquiry. For now, this saves only inside the page state.
        </p>
      </div>

      {isSubmitted ? (
        <div className="success-box">
          <h2>Inquiry sent</h2>
          <p>
            Thanks, {formData.name}. Your inquiry for {rental.title} is ready
            for review.
          </p>
          <Link className="button primary" to="/">
            Browse more rentals
          </Link>
        </div>
      ) : (
        <form className="inquiry-form" onSubmit={handleSubmit}>
          <label>
            Full name
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Email
            <input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Move-in date
            <input
              name="moveInDate"
              type="date"
              value={formData.moveInDate}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Message
            <textarea
              name="message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell the owner why this rental works for you."
            />
          </label>
          {error && <p className="error-text">{error}</p>}
          <button className="button primary" type="submit">
            Send inquiry
          </button>
        </form>
      )}
    </section>
  );
}

export default ApplyPage;
