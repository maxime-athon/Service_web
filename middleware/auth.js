const authUtils = require("../utils/authUtils");

const auth = async (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ message: "No token provided or Bearer missing" });
    }
    try {
    const token = authHeader.split(" ")[1];
        const decoded = await authUtils.verifyToken(token);
        req.user = decoded;
        next();
    } catch (error) {
        if (error.name === "JsonWebTokenError") {
            return res.status(401).json({ message: "Invalid token" });
        }
        if (error.name === "TokenExpiredError") {
            return res.status(401).json({ message: "Token expired" });
        }
        if (error.name === "TokenNotBeforeError") {
            return res.status(401).json({ message: "Token not before" });
        }
        if (error.name === "TokenMalformed") {
            return res.status(401).json({ message: "Token malformed" });
        }
        return res.status(401).json({ message: "Invalid token" });
    }
}


module.exports = auth;