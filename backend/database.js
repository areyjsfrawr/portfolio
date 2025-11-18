const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./v' + 'pn.db');

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE,
      password TEXT
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS servers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      ip_address TEXT
    )
  `);

  db.get('SELECT COUNT(*) as count FROM servers', (err, row) => {
    if (err) {
      console.error(err.message);
      return;
    }

    if (row.count === 0) {
      // These are placeholder values.
      // Replace with your actual VPN server IP addresses.
      const stmt = db.prepare('INSERT INTO servers (name, ip_address) VALUES (?, ?)');
      stmt.run('USA', '1.2.3.4');
      stmt.run('UK', '5.6.7.8');
      stmt.finalize();
    }
  });
});

module.exports = db;
