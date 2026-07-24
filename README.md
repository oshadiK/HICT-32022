# HICT 32022 — Books API + Auth + Database

Combines Week 3 (Express books API), Week 4 (JWT authentication), and
Week 5 (SQLite persistence via better-sqlite3).

## Setup

```
npm install
node server.js
```

First run prints `Database seeded with 2 users.` and creates `users.db`
in the project folder. Later runs skip the seed — your data stays.

## Seeded accounts

| username | password | role  |
|----------|----------|-------|
| kamal    | 1234     | admin |
| nimali   | abcd     | student |

## Using the web page (easiest way to test)

With the server running, open **http://localhost:3000** in your browser.
"The Archive" — a dark, brass-lamp themed site — loads across four pages:

- **Shelf** (`/index.html`) — the Week 3 books API, browse and add titles
- **Log In** (`/login.html`) — signs you in, stores the JWT, redirects to Dashboard
- **Register** (`/register.html`) — creates a new row in `users.db`
- **Dashboard** (`/dashboard.html`) — protected route; redirects to Log In if you have no token, shows your username/role/JWT, and has two buttons under "Prove the gate works" that hit `/dashboard` with no token and with a broken token so you can see the `401` and `403` responses without leaving the browser

The token is kept in the browser's `localStorage` so it survives page
navigation (not page *refreshes of the server* — that's still `users.db`'s job).

## Testing in Thunder Client (optional — same routes, raw JSON)

1. **Log in** — `POST http://localhost:3000/login`, Body → JSON:
   `{ "username": "kamal", "password": "1234" }`. Copy the `token`
   from the 200 reply.
2. **Open the dashboard** — `GET http://localhost:3000/dashboard`,
   Headers tab → `Authorization: Bearer <paste token here>`.
3. **Prove the gate works** — send the same request with no header
   (expect `401`), then with a mangled token (expect `403`).
4. **Register a new user** — `POST http://localhost:3000/register`,
   Body → JSON: `{ "username": "sunil", "password": "pass1" }`.
   Registering the same username again returns `409`.
5. **Books API** — `GET /api/books`, `POST /api/books` still work as
   in Week 3 (in-memory, not persisted).

## Restart proof (Week 5's point)

Register a user, restart the server (`Ctrl+C`, `node server.js`
again), log in as that user — it still works. `users.db` is the
ledger; it survives the restart. Books do not, since they're still
an in-memory array.

## Known debt (fixed in Week 7)

- Passwords are stored in plain text in `users.db`.
- `SECRET_KEY` is hardcoded in `middleware/auth.js`.

Never commit `users.db` — it's binary and creates unreadable merge
conflicts. `.gitignore` already excludes it.
