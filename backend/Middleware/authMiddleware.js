const jwt = require("jsonwebtoken");

const auth = (roles = []) => {
    return (req, res, next) => {
        try {
            // Ensure roles is always an array
            if (typeof roles === "string") {
                roles = [roles];
            }

            // Get token from cookies or Authorization header
            const token =
                req.cookies?.token || req.headers.authorization?.split(" ")[1];

            if (!token) {
                return res.status(401).json({ message: "No token provided" });
            }

            // Verify token
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = decoded;

            // Role check
            if (roles.length && !roles.includes(decoded.role)) {
                return res.status(403).json({ message: "Access denied" });
            }

            next();
        } catch (err) {
            console.error("Auth Error:", err.message);
            res.status(401).json({ message: "Invalid or expired token" });
        }
    };
};

module.exports = auth; 