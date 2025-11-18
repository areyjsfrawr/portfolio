const db = require('../database');

const Server = {
  getAll: (callback) => {
    db.all('SELECT * FROM servers', callback);
  },
};

module.exports = Server;
