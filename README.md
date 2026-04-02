# openclaw-gateway

Minimal OpenClaw gateway repo for a deployed MILA-AI app. This repo is meant to expose the HTTP API that MILA-AI calls; it does not need to own the Telegram bot channel.

## What gets committed

- `package.json`
- `package-lock.json`
- `openclaw.json`
- `scripts/run-gateway.js`
- `.env.example`
- `.gitignore`

## What stays local

- `node_modules/`
- `.openclaw/`
- `.env`

## Replit setup

Set these Replit secrets:

```dotenv
OPENAI_API_KEY=...
OPENCLAW_GATEWAY_TOKEN=...
OPENCLAW_CONFIG_PATH=./openclaw.json
```

Use this start command in Replit:

```bash
npm start
```

The start script reads Replit's `PORT` automatically and runs:

```bash
npx openclaw gateway run --port "$PORT"
```

## Local run

```bash
npm start
```

If you use local environment variables, keep them in an uncommitted `.env` or set them in your shell before starting.
