const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");

dotenv.config({
    path: '../.env',
    quiet: true
});

const generateToken = (user) => {
    const payload = {
        id: user.id,
        role: user.role,
        expiresIn: 1 * 60 * 1000,
    }
    return jwt.sign(payload, process.env.ACCESS_SECRET, { expiresIn: "1m" });
};

const verifyToken = (token) => {
    return jwt.verify(token, process.env.ACCESS_SECRET);
};

const generateRefresh = (user) =>{
    const payload = {
        id: user.id,
        role: user.role,
        expiresIn: 5 * 60 * 1000,
    }
    return jwt.sign(payload, process.env.REFRESH_SECRET, { expiresIn: "5m" });
}

module.exports = { generateToken, verifyToken, generateRefresh};