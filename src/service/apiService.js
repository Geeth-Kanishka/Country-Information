const { v4: uuidv4 } = require("uuid");
const ApiKeyModel = require("../models/apiKeyModel");

class ApiService {
  async createApiKey(userId, name) {
    const id = uuidv4();
    const key = uuidv4();
    return await ApiKeyModel.createApiKey({ userId, id, key, name });
  }

  async validate(key) {
    return await ApiKeyModel.validate({ key });
  }
}

module.exports = new ApiService();
