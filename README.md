# Backend

Minimal Node.js backend server for internal reviews. It is intended to be low code with no user management middleware.

## Setup

Install dependencies:

```bash
npm install
```

## Run

Development mode (with auto-reload):

```bash
npm run dev
```

Production mode:

```bash
npm start
```

The server will run on `http://localhost:5000`

## Endpoints

- `GET /` - Welcome message
- `GET /api/health` - Health check
