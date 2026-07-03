import express from "express";
import cors from "cors";
import { rentals } from "./src/data/rentals.js";

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.get("/api/rentals/:id", (req, res) => {
  const rentalId = req.params.id;

  const rental = rentals.find((rental) => rental.id === rentalId);
 
  if (!rental) { 
    return res.status(404).json({
      error: "Rental not found",
    });
  }

  res.json(rental);
});

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Rental Scout API is running",
  });
});

app.get("/api/rentals", (req, res) => {
  res.json(rentals);
});

app.post("/api/rentals", (req, res) => {
  const { title, city, type, rent, bedrooms, description } = req.body;

  if (!title || !city || !type || !rent || !bedrooms || !description) {
    return res.status(400).json({
      error: "Please send title, city, type, rent, bedrooms, and description.",
    });
  }

  const newRental = {
    id: title.toLowerCase().replaceAll(" ", "-"),
    title,
    city,
    type,
    rent: Number(rent),
    bedrooms: Number(bedrooms),
    image:
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=900&auto=format&fit=crop",
    tags: ["New listing"],
    description,
  };

  rentals.push(newRental);
  res.status(201).json(newRental);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
