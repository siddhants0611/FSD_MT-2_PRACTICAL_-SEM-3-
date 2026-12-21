
const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = 3000;

// 1. Middleware
app.use(express.json());

// 2. MongoDB Connection
const DB_URL = "mongodb://127.0.0.1:27017/libraryDB";

// 3. Book Schema
const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    author: {
        type: String,
        required: true
    },
    genre: {
        type: String,
        required: true
    },
    publishedYear: {
        type: Number,
        required: true
    }
});

// 4. Book Model
const Book = mongoose.model("Book", bookSchema);

// 5. CREATE - POST
app.post("/books", async (req, res) => {
    try {
        const book = new Book(req.body);
        const savedBook = await book.save();

        res.status(201).json({
            message: "Book added successfully",
            data: savedBook
        });
    }
    catch (err) {
        res.status(400).json({
            message: err.message
        });
    }
});

// 6. READ - GET ALL BOOKS
app.get("/books", async (req, res) => {
    try {
        const books = await Book.find();

        res.status(200).json(books);
    }
    catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
});

// 7. UPDATE - PUT
app.put("/books/:id", async (req, res) => {
    try {
        const updatedBook = await Book.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true, runValidators: true }
        );

        if (!updatedBook) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        res.status(200).json({
            message: "Book updated successfully",
            data: updatedBook
        });
    }
    catch (err) {
        res.status(400).json({
            message: err.message
        });
    }
});

// 8. DELETE
app.delete("/books/:id", async (req, res) => {
    try {
        const deletedBook = await Book.findByIdAndDelete(
            req.params.id
        );

        if (!deletedBook) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        res.status(200).json({
            message: "Book deleted successfully"
        });
    }
    catch (err) {
        res.status(400).json({
            message: err.message
        });
    }
});

// 9. MongoDB Connection and Server Start
mongoose.connect(DB_URL)
    .then(() => {
        console.log("MongoDB Connected Successfully");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.log("MongoDB Connection Error:", err);
    });
