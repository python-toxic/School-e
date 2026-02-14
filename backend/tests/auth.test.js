const request = require('supertest');
const { MongoMemoryServer } = require('mongodb-memory-server');
const mongoose = require('mongoose');
const connectDB = require('../src/config/db');
let app;

jest.setTimeout(20000);

describe('Auth API', () => {
  let mongod;

  beforeAll(async () => {
    mongod = await MongoMemoryServer.create();
    const uri = mongod.getUri();
    await connectDB(uri);
    app = require('../src/app');
  });

  afterAll(async () => {
    await mongoose.connection.dropDatabase();
    await mongoose.connection.close();
    if (mongod) await mongod.stop();
  });

  test('register -> login -> me', async () => {
    const user = { name: 'Test User', email: 'test@example.com', password: 'password123' };

    const agent = request.agent(app);
    const regRes = await agent.post('/api/auth/register').send(user).expect(200);
    expect(regRes.body).toHaveProperty('accessToken');
    expect(regRes.body.user.email).toBe(user.email.toLowerCase());

    const loginRes = await agent.post('/api/auth/login').send({ identifier: user.email, password: user.password }).expect(200);
    expect(loginRes.body).toHaveProperty('accessToken');

    const accessToken = loginRes.body.accessToken;
    const meRes = await agent.get('/api/auth/me').set('Authorization', `Bearer ${accessToken}`).expect(200);
    expect(meRes.body.user.email).toBe(user.email.toLowerCase());
  });

  test('refresh token returns new access token', async () => {
    const user = { name: 'Ref User', email: 'ref@example.com', password: 'password123' };
    const agent = request.agent(app);
    const regRes = await agent.post('/api/auth/register').send(user).expect(200);
    // refresh uses cookie; agent has cookie
    const r = await agent.post('/api/auth/refresh').expect(200);
    expect(r.body).toHaveProperty('accessToken');
  });
});
