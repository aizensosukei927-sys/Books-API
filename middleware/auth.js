import jwt from "jsonwebtoken";

// Protected routes expect: Authorization: Bearer <token>
export default function auth(req, res, next) {
    const header = req.headers.authorization;

    if (!header || !header.startsWith("Bearer ")) {
        return res.status(401).json({ message: "No token, please sign in" });
    }

    const token = header.slice("Bearer ".length).trim();
    if (!token) {
        return res.status(401).json({ message: "No token, please sign in" });
    }

    try {
        const decoded = jwt.verify(token, process.env.SECRET, {
            algorithms: ["HS256"]
        });
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({ message: "Invalid or expired token" });
    }
}
