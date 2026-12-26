import cors from "cors";
import "dotenv/config";
import express from "express";
import mongoose from "mongoose";

import authRoutes from "./routes/auth_routes.js";
import categoryRoutes from "./routes/category_routes.js";
import bookRoutes from "./routes/book_routes.js";

const app = express();
app.use(cors({ origin: "http://localhost:5173" }));

// Lets Express read the JSON we send from Postman
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Welcome to the Books API");
});

app.use("/api/auth", authRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/books", bookRoutes);

// Connect to MongoDB, then start the server
mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected");
        app.listen(process.env.PORT, () => {
            console.log("Server running on http://localhost:" + process.env.PORT);
        });
    })
    .catch((error) => {
        console.log("MongoDB error:", error.message);
    });
