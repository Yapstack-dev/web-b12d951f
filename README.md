# web

A single-page task board with three columns: To Do, In Progress and Completed.

- Loads tasks with `GET /tasks` and groups them by status.
- Add a task from the form at the top of To Do (`POST /tasks`).
- Move a task between columns with the dropdown on each card (`PATCH /tasks/{id}`).

## Run

    API_URL=http://localhost:4000 npm start

The server listens on `PORT` (default 3000), proxies `/api/*` to `API_URL` (stripping `/api`), and exposes `GET /health`.
