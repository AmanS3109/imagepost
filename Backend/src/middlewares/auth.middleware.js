const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");

async function authMiddleware(req, res, next) {
    try {
        // Get token from cookies
        const token = req.cookies.token;

        if (!token) {
            return res.status(401).json({ message: "No token provided. Please login." });
        }

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Find user from token payload
        const user = await userModel.findById(decoded.userId).select("-password");

        if (!user) {
            return res.status(401).json({ message: "User not found. Please login again." });
        }

        // Attach user to request object
        req.user = user;
        next();
    } catch (error) {
        return res.status(401).json({ message: "Invalid token. Please login again." });
    }
}

module.exports = authMiddleware;
