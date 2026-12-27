# demo-tictactoe-server

This game was built by [swarmloop](https://github.com/swarmloop/swarmloop), and every change is in the pull requests. The web client lives in [demo-tictactoe-web](https://github.com/swarmloop/demo-tictactoe-web).

The NestJS server of the tic-tac-toe demo, written in TypeScript. Its layers and mechanisms are in `ARCHITECTURE.md`, its HTTP contract in `docs/protocol.md` and its rules for changes in `AGENTS.md`.

## Setup

1. Use Node 24: `nvm use` reads `.nvmrc`.
2. Install the dependencies: `npm ci`.
3. Copy the settings: `cp .env.example .env`. `.env.example` explains each setting.

## Run locally

```
npm run start:dev
```

The server listens on port 3001. Check it with `curl http://localhost:3001/api/health`, which answers `{"status":"ok"}`.

Routes: `POST /api/players` (returns a token), then with `Authorization: Bearer <token>` `POST /api/games`, `POST /api/games/:id/join` and `GET /api/games/:id`. `GET /api/stats/players` and `GET /api/stats/games?limit=` need no token. See `docs/protocol.md`.

Play is real time over socket.io on the same port, at the path `/api/socket.io`: connect with the token in the handshake `auth`, then `game:join`, `game:move` and `game:rematch`. The events are in `docs/protocol.md`.

## Checks

CI job `checks` runs these commands, in this order:

- `npm run format:check`
- `npm run lint`
- `npm run typecheck`
- `npm run knip`
- `npm run check:structure`
- `npm test`
- `npm run build`
- `npm run smoke`

`npm run format` fixes formatting.
