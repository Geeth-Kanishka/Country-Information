const sqlite3 = require("sqlite3").verbose();
require("dotenv").config();
const dbPath = process.env.DB_PATH || "./users.db";

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error(err.message);
  } else {
    console.log(`Connected database at ${dbPath}.`);
  }
});

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      email TEXT UNIQUE,
      password TEXT
    )
  `);
});

module.exports = db;
