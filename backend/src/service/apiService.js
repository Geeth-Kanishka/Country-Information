const { v4: uuidv4 } = require("uuid");
const bcrypt = require("bcrypt");
const ApiKeyModel = require("../models/apiKeyModel");

class ApiService {
  async createApiKey(userId, name) {
    const id = uuidv4();
    const key = uuidv4();
    const hashedKey = await bcrypt.hash(key, 10);
    await ApiKeyModel.createApiKey({ userId, id, key: hashedKey, name });
    return { id, key, name, userId };
  }

  async getAllKeys(userId) {
    return await ApiKeyModel.getAllKeys({ userId });
  }

  async deleteApiKey(id, userId) {
    return await ApiKeyModel.deleteApiKey({ id, userId });
  }

  async validate(key, userId) {
    return await ApiKeyModel.validate({ key, userId });
  }

  async updateKeyValue(userId, keyId) {
    const newkey = uuidv4();
    const hashedKey = await bcrypt.hash(newkey, 10);
    await ApiKeyModel.updateApiKeyValue({ keyId, hashedKey, userId });
    return { newkey };
  }
}

module.exports = new ApiService();
