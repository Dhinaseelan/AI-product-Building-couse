import { useEffect, useState } from "react";
import "./App.css";

function App() {
    const [listings, setListings] = useState([]);

    useEffect(() => {
        fetch("http://localhost:5000/api/listings")
            .then((res) => res.json())
            .then((data) => setListings(data))
            .catch((error) => console.log(error));
    }, []);

    return (
        <main>
            <h1>Rental Scout</h1>
            <p>Find rental homes near you.</p>

            <h2>Available Listings</h2>

            {listings.map((listing) => (
                <div key={listing.id}>
                    <h3>{listing.title}</h3>
                    <p>{listing.location}</p>
                    <p>₹{listing.price}</p>
                    <p>{listing.bedrooms} bedroom</p>
                </div>
            ))}
        </main>
    );
}

export default App;