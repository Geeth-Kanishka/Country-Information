const db = require("../config/database");

class ApiKeymodel {
  async createApiKey({ userId, id, key, name }) {
    return new Promise((resolve, reject) => {
      db.run(
        "INSERT INTO api_keys (key,user_id, name) VALUES ( ?, ?, ?)",
        [ key, userId, name],
        function (err) {
          if (err) {
            return reject(err);
          }
          resolve({ id, key, name, userId });
        }
      );
    });
  }

  async validate({ key }) {
    return new Promise((resolve, reject) => {
      db.get(
        "SELECT * FROM api_keys WHERE key = ? AND is_active = 1",
        [key],
        (err, row) => {
          if (err) reject(err);
          else {
            if (row) {
              db.run(
                "UPDATE api_keys SET last_used = CURRENT_TIMESTAMP WHERE key = ?",
                [key]
              );
            }
            resolve(row);
          }
        }
      );
    });
  }

  async getAllKeys({ userId }) {
    console.log("id her:", userId)
    return new Promise((resolve, reject) => {
      db.all(
        "SELECT id, key, name, last_used FROM api_keys WHERE user_id = ?",
        [userId],
        (err, rows) => {
          if (err) reject(err);
          resolve(rows);
        }
      );
    });
  }
}

module.exports = new ApiKeymodel();
