const apiService = require("../service/apiService");

const apiKeyMiddleware = async (req, res, next) => {
  const apiKey = req.header("X-API-Key");
  const userId = req.user.id;
  if (!apiKey) {
    return res.status(401).json({ error: "No apiKey provided" });
  }
  try {
    const keyData = await apiService.validate(apiKey,userId);
    console.error("keyData", keyData)
    if (!keyData) {
      return res.status(403).json({ error: "Invalid API key" });
    }
    next();
  } catch (error) {
    return res.status(500).json({ error: "Error validating API key" });
  }
};

module.exports = apiKeyMiddleware;
