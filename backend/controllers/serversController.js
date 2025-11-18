const Server = require('../models/server');

exports.getServers = (req, res) => {
  Server.getAll((err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
};
