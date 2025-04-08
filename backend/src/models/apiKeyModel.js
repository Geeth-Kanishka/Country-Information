const db = require("../config/database");
const bcrypt = require("bcrypt");

class ApiKeymodel {
  async createApiKey({ userId, id, key, name }) {
    return new Promise((resolve, reject) => {
      db.run(
        "INSERT INTO api_keys (key,user_id, name) VALUES ( ?, ?, ?)",
        [key, userId, name],
        function (err) {
          if (err) {
            return reject(err);
          }
          resolve({ id, key, name, userId });
        }
      );
    });
  }

  async validate({ key, userId }) {
    const rows = await new Promise((resolve, reject) => {
      db.all(
        "SELECT * FROM api_keys WHERE is_active = 1 AND user_id = ?",
        [userId],
        (err, rows) => {
          if (err) reject(err);
          resolve(rows);
        }
      );
    });

    for (const row of rows) {
      const match = await bcrypt.compare(key, row.key);
      if (match) {
        await new Promise((resolve, reject) => {
          db.run(
            "UPDATE api_keys SET last_used = CURRENT_TIMESTAMP, usage_count = usage_count + 1 WHERE id = ?",
            [row.id],
            (err) => {
              if (err) reject(err);
              resolve();
            }
          );
        });
        return row;
      }
    }
    return null;
  }

  async getAllKeys({ userId }) {
    return new Promise((resolve, reject) => {
      db.all(
        "SELECT id, name,last_used, created_at, usage_count FROM api_keys WHERE user_id = ? ORDER BY created_at DESC",
        [userId],
        (err, rows) => {
          if (err) reject(err);
          resolve(rows);
        }
      );
    });
  }

  async deleteApiKey({ id, userId }) {
    return new Promise((resolve, reject) => {
      db.run("DELETE FROM api_keys WHERE id = ? AND user_id = ?", [id, userId], function (err) {
        if (err) reject(err);
        resolve(this.changes > 0);
      });
    });
  }

  async updateApiKeyValue({ keyId, hashedKey, userId }) {
    return new Promise((resolve, reject) => {
      db.run(
        "UPDATE api_keys SET key = ?,created_at = CURRENT_TIMESTAMP WHERE id = ? AND user_id = ?",
        [hashedKey, keyId, userId],
        function (err) {
          if (err) {
            reject(err);
          } else {
            resolve(this.changes > 0);
          }
        }
      );
    });
  }
}

module.exports = new ApiKeymodel();
