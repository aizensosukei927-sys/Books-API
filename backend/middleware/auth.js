import jwt from "jsonwebtoken";

// This function runs BEFORE the controller on protected routes.
// Postman must send:  Authorization: Bearer <token>
export default function auth(req, res, next) {
    const header = req.headers.authorization;

    if (!header) {
        return res.status(401).json({ message: "No token, please sign in" });
    }

    const token = header.split(" ")[1]; // "Bearer abc123" -> "abc123"

    try {
        jwt.verify(token, process.env.JWT_SECRET);
        next(); // token is good, go to the controller
    } catch (error) {
        res.status(401).json({ message: "Invalid or expired token" });
    }
}
