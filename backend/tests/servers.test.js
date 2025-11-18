const request = require('supertest');
const express = require('express');
const bodyParser = require('body-parser');
const serverRoutes = require('../routes/servers');
const authMiddleware = require('../middleware/auth');
const jwt = require('jsonwebtoken');

const app = express();
app.use(bodyParser.json());
app.use('/api/servers', authMiddleware, serverRoutes);

describe('Servers Endpoints', () => {
  it('should not get servers without a token', async () => {
    const res = await request(app).get('/api/servers');
    expect(res.statusCode).toEqual(401);
  });

  it('should get servers with a valid token', async () => {
    const token = jwt.sign({ id: 1 }, process.env.JWT_SECRET, { expiresIn: '1h' });
    const res = await request(app)
      .get('/api/servers')
      .set('Authorization', token);
    expect(res.statusCode).toEqual(200);
    expect(res.body.length).toBeGreaterThan(0);
  });
});
