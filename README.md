# HelpDesk Mini — Tickets + SLA + Comments

Stack: **Node.js + Express + MongoDB + HTML/CSS/JS**

## Run locally
```bash
npm install
cp .env.example .env
# add your MongoDB connection string
npm run dev
```
Open: `http://localhost:8080` (frontend) and API at `http://localhost:8080/api`.

## Deploy
- Render / Railway / Vercel supported (configure env vars).
- Ensure `ALLOWED_ORIGIN` matches your frontend domain if separate.

## API
- `POST /api/tickets`
- `GET /api/tickets`
- `GET /api/tickets/:id`
- `PATCH /api/tickets/:id`
- `DELETE /api/tickets/:id`
- `POST /api/tickets/:id/comments`
