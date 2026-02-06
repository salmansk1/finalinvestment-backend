const jwt = require("jsonwebtoken");
const User = require("../models/User");

const adminAuth = async (req, res, next) => {
    try {
        const token = req.header("Authorization");
        if (!token) {
            return res.status(401).json({ message: "No token, authorization denied" });
        }

        const decoded = jwt.verify(token.replace("Bearer ", ""), process.env.JWT_SECRET);
        const user = await User.findById(decoded.id);

        if (!user || user.role !== "admin") {
            return res.status(403).json({ message: "Access denied, admin only" });
        }

        req.user = user;
        next();
    } catch (err) {
        console.error("Admin Auth Error:", err.message);
        res.status(401).json({ message: "Token is not valid" });
    }
};

module.exports = adminAuth;

