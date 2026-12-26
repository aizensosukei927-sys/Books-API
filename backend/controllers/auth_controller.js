import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

// POST /api/auth/signup
export async function signup(req, res) {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: "name, email and password are required" });
        }

        // Is the email already used?
        const oldUser = await User.findOne({ email });
        if (oldUser) {
            return res.status(400).json({ message: "Email already used" });
        }

        // Never save the real password: save the hashed one
        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({ name, email, password: hashedPassword });

        res.status(201).json({ message: "Account created", id: user._id });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// POST /api/auth/signin
export async function signin(req, res) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "email and password are required" });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "Wrong email or password" });
        }

        // Compare the typed password with the hashed one in the database
        const isCorrect = await bcrypt.compare(password, user.password);
        if (!isCorrect) {
            return res.status(400).json({ message: "Wrong email or password" });
        }

        // Create the token (valid for 1 day)
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" });

        res.json({ message: "Signed in", token: token });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}
