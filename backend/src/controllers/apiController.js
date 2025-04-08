const ApiService = require("../service/apiService");

class ApiController {
  static async create(req, res) {
    try {
      const { name } = req.body;
      const userId = req.user.id;
      if (!name) {
        return res.status(400).json({ error: "Name is required" });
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
      const apiKeys = await ApiService.getAllKeys(userId);
      return res.status(200).json({ message: "getAllKeys success", apiKeys });
    } catch (error) {
      console.error("Error during getAllKeys:", error);
      return res.status(500).json({ error: error.message });
    }
  }

  static async deleteApiKey(req, res) {
    try {
      const id = req.params.id;
      const userId = req.user.id;
      const success = await ApiService.deleteApiKey(id, userId);
      if (success) {
        return res.status(200).json({ success: true, message: "deleted sucess" });
      } else {
      }
    } catch (error) {
      console.error("Error during deleteApiKey:", error);
      res.status(500).json({ error: error.message });
    }
  }

  static async regenerateKey(req, res) {
    try {
      const userId = req.user.id;
      const {keyId} = req.body;
      const apiKey = await ApiService.updateKeyValue(userId, keyId);
      res.status(201).json({ message: "apiKey regenerated successfully", apiKey });
    } catch (error) {
      console.error("Error during regenerateKey:", error);
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = ApiController;
