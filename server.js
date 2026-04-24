const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/bookstore";

const bookSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    author: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    genre: { type: String, required: true, trim: true }
  },
  { timestamps: true }
);

const Book = mongoose.model("Book", bookSchema);

app.get("/", (_req, res) => {
  res.json({ message: "Bookstore API is running" });
});

// Add a new book
app.post("/books", async (req, res) => {
  try {
    const { title, author, price, genre } = req.body;

    if (!title || !author || price === undefined || !genre) {
      return res.status(400).json({
        message: "title, author, price, and genre are required"
      });
    }

    const book = await Book.create({ title, author, price, genre });
    return res.status(201).json(book);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

// Retrieve all books
app.get("/books", async (_req, res) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    return res.json(books);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

// Update book details
app.put("/books/:id", async (req, res) => {
  try {
    const updatedBook = await Book.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!updatedBook) {
      return res.status(404).json({ message: "Book not found" });
    }

    return res.json(updatedBook);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

// Delete a book
app.delete("/books/:id", async (req, res) => {
  try {
    const deletedBook = await Book.findByIdAndDelete(req.params.id);

    if (!deletedBook) {
      return res.status(404).json({ message: "Book not found" });
    }

    return res.json({ message: "Book deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

async function startServer() {
  try {
    await mongoose.connect(MONGODB_URI);
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
}

startServer();
