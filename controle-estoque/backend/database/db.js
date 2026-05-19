const sqlite3 = require("sqlite3").verbose();

const path = require("path");

const db = new sqlite3.Database(
  path.resolve(__dirname, "estoque.db"),
  (err) => {
    if (err) {
      console.log(err);
    } else {
      console.log("Banco conectado!");
    }
  }
);

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      quantity INTEGER DEFAULT 0,
      minQuantity INTEGER DEFAULT 1,
      type TEXT DEFAULT 'escritorio'
    )
  `);
});

module.exports = db;