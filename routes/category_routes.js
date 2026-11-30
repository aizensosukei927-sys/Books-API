import express from "express";
import auth from "../middleware/auth.js";
import {
    getCategories,
    getCategoryById,
    addCategory,
    updateCategory,
    deleteCategory
} from "../controllers/category_controller.js";

const router = express.Router();

// Reading is free, changing data needs a token (auth)
router.get("/", getCategories);
router.get("/:id", getCategoryById);
router.post("/", auth, addCategory);
router.put("/:id", auth, updateCategory);
router.delete("/:id", auth, deleteCategory);

export default router;
