import type { INestApplication } from '@nestjs/common';

// The one place the public API prefix and the socket.io path are set.
const API_PREFIX = '/api';

export const SOCKET_PATH = `${API_PREFIX}/socket.io`;

export function applyApiPrefix(app: INestApplication): void {
  app.setGlobalPrefix(API_PREFIX);
}
