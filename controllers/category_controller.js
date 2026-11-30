import Category from "../models/Category.js";
import Book from "../models/Livre.js";

// GET all categories
export async function getCategories(req, res) {
    try {
        const categories = await Category.find();
        res.json(categories);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// GET one category
export async function getCategoryById(req, res) {
    try {
        const category = await Category.findById(req.params.id);
        if (!category) {
            return res.status(404).json({ message: "Category not found" });
        }
        res.json(category);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// POST add a category
export async function addCategory(req, res) {
    try {
        const category = await Category.create({ name: req.body.name });
        res.status(201).json(category);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}

// PUT update a category
export async function updateCategory(req, res) {
    try {
        const category = await Category.findByIdAndUpdate(
            req.params.id,
            { name: req.body.name },
            { new: true } // return the updated version
        );
        if (!category) {
            return res.status(404).json({ message: "Category not found" });
        }
        res.json(category);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}

// DELETE a category
export async function deleteCategory(req, res) {
    try {
        // Do not delete a category that still has books
        const book = await Book.findOne({ category: req.params.id });
        if (book) {
            return res.status(400).json({ message: "This category still has books" });
        }

        const category = await Category.findByIdAndDelete(req.params.id);
        if (!category) {
            return res.status(404).json({ message: "Category not found" });
        }
        res.json({ message: "Category deleted" });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}
