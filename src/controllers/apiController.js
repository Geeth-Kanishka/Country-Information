const ApiService = require("../service/apiService");

class ApiController {
  static async create(req, res) {
    try {
      const { name } = req.body;
      const userId = req.user.id;
      console.log(name, userId)
      if (!name) {
        return res.status(400).json({ error: "All fields are required" });
      }
      const apiKey = await ApiService.createApiKey(userId, name);
      res.status(201).json({ message: "apiKey created successfully", apiKey });
    } catch (error) {
      console.error("Error during api key creation:", error);
      res.status(500).json({ error: error.message });
    }
  }

  static async getAllKeys(req, res) {
    try {
      const userId = req.user.id;
      console.log( userId)

      const apiKeys = await ApiService.getAllKeys(userId);
      console.log("keys:::", apiKeys)
      res.render("manageApiKeys", { apiKeys }); //implement
    } catch (error) {
      console.error("Error during api key creation:", error);
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = ApiController;
