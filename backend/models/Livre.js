import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
    title: { type: String, required: true },
    author: { type: String, required: true },
    price: { type: Number, required: true, min: 0.01 },
    published_date: { type: Date, default: Date.now },

    // A book belongs to one category (we store the category id)
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
        required: true
    }
});

export default mongoose.model("Book", bookSchema);
