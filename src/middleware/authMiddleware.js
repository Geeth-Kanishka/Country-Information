const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  //const token = req.header("Authorization")?.replace("Bearer ", "");
  const token = req.cookies["authToken"];
  if (!token) {
    res.clearCookie("authToken");
    if (req.xhr) {
      return res
        .status(401)
        .json({ error: "No token provided", redirectTo: "/" });
    } else {
      return res.redirect("/");
    }
  }

  try {
    const decoded = jwt.verify(token, "secret-key");
    req.user = decoded;
    next();
  } catch (error) {
    // return res.status(401).json({ error: "Invalid or expired token" });
    res.clearCookie("authToken");
    if (req.xhr) {
      console.log("xhr");
      return res
        .status(401)
        .json({ error: "No token provided", redirectTo: "/" });
    } else {
      return res.redirect("/");
    }
  }
};

module.exports = authMiddleware;
