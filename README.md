# ServiceDesk Pro — ticket management

Full-stack ticket workflow with requester registration, JWT authentication, role gates for technician/admin operations, ticket comments, status and priority updates, optional email notifications, MongoDB, a React dashboard starter and OpenAPI sketch.

## Quick start
1. Copy `.env.example` to `.env`, set `JWT_SECRET`.
2. `docker compose up --build` (API, MongoDB, client). Client: http://localhost:5173; API: http://localhost:5000.
3. Register at `POST /api/auth/register`, login at `/api/auth/login`. To exercise technician features, create a technician account directly in MongoDB (do not enable role self-assignment).

## API
- `GET /api/health`
- `POST /api/auth/register`, `/api/auth/login`
- `GET/POST /api/tickets`; `GET /api/tickets/:id`
- `PATCH /api/tickets/:id` (technician/admin); `POST /api/tickets/:id/comments`

## Tests
`npm install && npm test` (health endpoint test); Jest + Supertest. Extend with auth, ticket ownership and workflow tests before production.

## Notes
Email notifications are optional and skipped unless SMTP variables are configured. The client is intentionally a compact starter UI; the API has broader role-aware workflow behavior. Change the dev JWT secret, configure email and MongoDB, add rate limiting and audit logs before production.
