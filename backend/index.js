require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const authRoutes = require('./routes/auth');
const serverRoutes = require('./routes/servers');
const authMiddleware = require('./middleware/auth');

const app = express();
const port = 3000;

app.use(bodyParser.json());
app.use('/api/auth', authRoutes);
app.use('/api/servers', authMiddleware, serverRoutes);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
