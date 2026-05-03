# Frontend-Only Development Setup

This guide explains how to work on the frontend without running the backend locally, using the hosted API instead.

## Quick Start

1. **Install dependencies:**
   ```bash
   cd react-lifeandhomes-core
   bun install
   ```

2. **Configure environment:**
   - The `.env` file is already configured to use the hosted API at `https://lnh-3fjcpg.box1.dev`
   - No changes needed unless you want to use a different API endpoint

3. **Start development server:**
   ```bash
   bun run dev
   ```

   The app will be available at `http://localhost:5173`

## How It Works

- **API Configuration**: The frontend uses the `VITE_API_BASE_URL` environment variable to connect to the hosted API
- **No Proxy**: When `VITE_API_BASE_URL` is set, Vite's proxy is disabled and all API calls go directly to the hosted endpoint
- **CORS**: The hosted API is configured to accept requests from `http://localhost:5173`
- **Authentication**: Session-based auth works seamlessly with the hosted API using cookies

## API Client Generation

If the backend API changes, you'll need to update the TypeScript client:

1. Get the latest OpenAPI schema from the hosted API:
   ```bash
   curl https://lnh-3fjcpg.box1.dev/api/schema/ > schema.yml
   ```

2. Generate the TypeScript client:
   ```bash
   bun run generate
   ```

## Switching Between Local and Hosted Backend

To switch back to local backend development:

1. Comment out or remove `VITE_API_BASE_URL` in `.env`:
   ```bash
   # VITE_API_BASE_URL=https://lnh-3fjcpg.box1.dev
   ```

2. Start the local backend:
   ```bash
   cd ../py-lifeandhomes-core
   task docker:up
   ```

3. Restart the frontend dev server

## Troubleshooting

- **CORS errors**: Make sure you're accessing the frontend at `http://localhost:5173` (not `127.0.0.1` or other variations)
- **Authentication issues**: Clear cookies for both `localhost` and `.box1.dev` domains
- **API changes**: Remember to regenerate the TypeScript client when the backend API changes