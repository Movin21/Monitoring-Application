# Simple Node.js Backend

A tiny Express backend with a few sample endpoints.

## Prerequisites

- Node.js 18+ (recommended)

## Run

```bash
npm install
npm run dev
```

Or run without watch mode:

```bash
npm start
```

## Endpoints

- `GET /` - basic welcome message
- `GET /health` - health status with uptime and timestamp
- `POST /api/echo` - returns the JSON body you send

### Example request

```bash
curl -X POST http://localhost:3000/api/echo \
  -H "Content-Type: application/json" \
  -d '{"hello":"world"}'
```
