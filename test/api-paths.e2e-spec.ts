import type { Server } from 'node:http';
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import {
  createGame,
  createPlayer,
  serverOf,
  type TestPlayer,
} from './game-setup';
import { connect, listen } from './socket-client';
import { createTestApp } from './test-app';

describe('the paths before /api', () => {
  let app: INestApplication;
  let server: Server;
  let url: string;
  let ada: TestPlayer;
  let bob: TestPlayer;
  let gameId: string;

  beforeAll(async () => {
    app = await createTestApp();
    server = serverOf(app);
    url = await listen(app);
    ada = await createPlayer(app, 'Ada');
    bob = await createPlayer(app, 'Bob');
    gameId = await createGame(app, ada);
  });

  afterAll(async () => {
    await app.close();
  });

  it.each([
    ['GET /health', () => request(server).get('/health')],
    [
      'POST /players',
      () => request(server).post('/players').send({ name: 'Cam' }),
    ],
    [
      'POST /games',
      () =>
        request(server)
          .post('/games')
          .set('Authorization', `Bearer ${ada.token}`),
    ],
    [
      'POST /games/:id/join',
      () =>
        request(server)
          .post(`/games/${gameId}/join`)
          .set('Authorization', `Bearer ${bob.token}`),
    ],
    [
      'GET /games/:id',
      () =>
        request(server)
          .get(`/games/${gameId}`)
          .set('Authorization', `Bearer ${ada.token}`),
    ],
    ['GET /stats/players', () => request(server).get('/stats/players')],
    ['GET /stats/games', () => request(server).get('/stats/games')],
  ])('answers 404 for the old %s', async (_label, send) => {
    const response = await send();

    expect(response.status).toBe(404);
  });

  it('refuses a socket at the old /socket.io path', async () => {
    await expect(connect(url, ada.token, '/socket.io')).rejects.toThrow();
  });

  it('answers 404 to the socket.io handshake at the old /socket.io path', async () => {
    await request(server)
      .get('/socket.io/?EIO=4&transport=polling')
      .expect(404);
  });
});
