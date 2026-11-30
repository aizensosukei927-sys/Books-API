import Book from "../models/Livre.js";
import Category from "../models/Category.js";

// GET all books (populate = show the category info instead of only its id)
export async function getAllBooks(req, res) {
    try {
        const books = await Book.find().populate("category");
        res.json(books);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// GET one book
export async function getBookById(req, res) {
    try {
        const book = await Book.findById(req.params.id).populate("category");
        if (!book) {
            return res.status(404).json({ message: "Book not found" });
        }
        res.json(book);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}

// POST add a book
export async function addBook(req, res) {
    try {
        // Check the category exists
        const category = await Category.findById(req.body.category);
        if (!category) {
            return res.status(400).json({ message: "Category not found" });
        }

        const book = await Book.create(req.body);
        res.status(201).json(book);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}

// PUT update a book
export async function updateBook(req, res) {
    try {
        const book = await Book.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!book) {
            return res.status(404).json({ message: "Book not found" });
        }
        res.json(book);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}

// DELETE a book
export async function deleteBook(req, res) {
    try {
        const book = await Book.findByIdAndDelete(req.params.id);
        if (!book) {
            return res.status(404).json({ message: "Book not found" });
        }
        res.json({ message: "Book deleted" });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}
