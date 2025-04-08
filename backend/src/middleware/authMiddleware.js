const jwt = require("jsonwebtoken");
require("dotenv").config();

const authMiddleware = async (req, res, next) => {
  const token = req.cookies["authToken"];
  if (!token) {
    res.clearCookie("authToken");
    return res.status(401).json({ error: "No token provided", redirectTo: "/" });
  }
  try {
    const decoded =  await jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    console.error("Token failed::", error.message);
    res.clearCookie("authToken");
    return res.status(401).json({ error: "Token expired or Invalid", redirectTo: "/" });
  }
};

module.exports = authMiddleware;
