import "dotenv/config";
import express from "express";
import mongoose from "mongoose";

import authRoutes from "./routes/auth_routes.js";
import categoryRoutes from "./routes/category_routes.js";
import bookRoutes from "./routes/book_routes.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Welcome to the Books API");
});

// TP6 authentication endpoints: POST /register and POST /login
app.use("/", authRoutes);

// Existing Books API endpoints are preserved.
app.use("/api/categories", categoryRoutes);
app.use("/api/books", bookRoutes);

const PORT = process.env.PORT || 3000;

mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected");
        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error("MongoDB error:", error.message);
        process.exit(1);
    });
