# Insta Lead Backend

Production-style Express + TypeScript backend foundation for the AI Lead Agent project.

## How to Run

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build TypeScript:

```bash
npm run build
```

Run the compiled backend:

```bash
npm start
```

The backend runs on `http://localhost:5001` by default.

## Project Structure

```text
backend/
  src/
    server.ts
    config/
      env.ts
    routes/
      index.ts
      leads.routes.ts
    controllers/
      leads.controller.ts
    services/
      leads.service.ts
    types/
      lead.ts
    middleware/
      error.middleware.ts
    utils/
      response.ts
```

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/health` | Health check |
| GET | `/api/leads` | List leads |
| POST | `/api/leads` | Create a lead |
| PATCH | `/api/leads/:id/status` | Update lead status |

## Data Flow

Requests enter through routes, move into controllers for HTTP handling, call services for business logic, and return consistent JSON responses through the shared response utility.

## Layer Responsibilities

- `routes`: Define API paths and connect endpoints to controllers.
- `controllers`: Read request data, call services, and send HTTP responses.
- `services`: Own lead management logic and temporary in-memory data.
- `middleware`: Centralize error and unknown-route handling.
- `types`: Store shared TypeScript domain types.
- `utils`: Provide reusable response helpers.

## Frontend Communication

The Next.js frontend can call this backend using the `/api` prefix, for example:

```ts
fetch("http://localhost:5001/api/leads")
```

For local development, keep the backend running on port `5001` and point the frontend API client to `http://localhost:5001`.
