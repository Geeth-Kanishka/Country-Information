const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  //const token = req.header("Authorization")?.replace("Bearer ", "");
  const token = req.cookies['authToken'];

  if (!token) {
    return res.status(401).json({ error: "No token provided" });
  }

  try {
    const decoded = jwt.verify(token, "secret-key");
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
};

module.exports = authMiddleware;
