import User from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// POST /register
export async function register(req, res) {
    try {
        const { userName, password } = req.body;

        if (!userName || !password) {
            return res.status(400).json("Champs obligatoires");
        }

        const existingUser = await User.findOne({ userName });
        if (existingUser) {
            return res.status(409).json("Utilisateur deja existant");
        }

        const salt = await bcrypt.genSalt();
        const hashedPassword = await bcrypt.hash(password, salt);

        await User.create({
            userName,
            password: hashedPassword,
            role: "USER"
        });

        return res.status(201).json("User bien enregistre");
    } catch (error) {
        // Handles duplicate-key races as well as other database errors.
        if (error.code === 11000) {
            return res.status(409).json("Utilisateur deja existant");
        }
        console.error("Register error:", error);
        return res.status(500).json("Erreur serveur");
    }
}

// POST /login
export async function login(req, res) {
    try {
        const { userName, password } = req.body;

        if (!userName || !password) {
            return res.status(400).json("Identifiants obligatoires");
        }

        const user = await User.findOne({ userName });
        if (!user) {
            return res.status(401).json("Nom d’utilisateur ou mot de passe incorrect");
        }

        const passwordIsCorrect = await bcrypt.compare(password, user.password);
        if (!passwordIsCorrect) {
            return res.status(401).json("Nom d’utilisateur ou mot de passe incorrect");
        }

        if (!process.env.SECRET) {
            console.error("SECRET is not configured in .env");
            return res.status(500).json("Erreur serveur");
        }

        const token = jwt.sign(
            {
                username: user.userName,
                role: user.role
            },
            process.env.SECRET,
            {
                algorithm: "HS256",
                expiresIn: "1h"
            }
        );

        return res.json(token);
    } catch (error) {
        console.error("Login error:", error);
        return res.status(500).json("Erreur serveur");
    }
}

// Compatibility exports for the earlier project naming, if needed elsewhere.
export const signup = register;
export const signin = login;
