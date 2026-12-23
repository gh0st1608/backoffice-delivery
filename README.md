# backoffice-delivery

Repository for the backoffice-delivery project.

## Run the BFF locally

Prerequisites:

- The `backend-delivery` repository cloned next to this one.
- Node.js and pnpm.

Steps:

1. Start the backend with `infra-delivery/local/up.sh --no-front`. It generates its own `INTERNAL_API_KEY` in each `backend-*/.env.local`.
2. Copy `bff/.env.example` to `bff/.env`.
3. In `bff/.env`, set the four service URLs to the local ports (auth `http://localhost:3000`, shop `http://localhost:3002`, order `http://localhost:3004`, payment `http://localhost:3005`). The example already has them.
4. Paste `INTERNAL_API_KEY` from `backend-order/.env.local` into `bff/.env`. Never commit it: `bff/.env` is ignored by Git.
5. Install dependencies with `pnpm install`.
6. Start the BFF with `pnpm --filter bff start:dev`.
7. Check it with `curl localhost:4000/health`, which should return `{"status":"ok"}`.

In production, every variable, including `INTERNAL_API_KEY`, comes from the secret environment variables of the hosting platform, never from a file.

## Run the backoffice locally

Prerequisites:

- The BFF running, as described above.
- An admin user in the auth service: only accounts with the `admin` role can log in, and they are created by hand in the auth database.

Steps:

1. Copy `.env.example` to `.env.local`. It sets `NEXT_PUBLIC_BFF_URL=http://localhost:4000`.
2. Check that `WEB_ORIGIN` in `bff/.env` is `http://localhost:3100`, the port of the frontend, so the BFF accepts its requests and cookies.
3. Start the frontend with `pnpm dev`.
4. Open `http://localhost:3100/backoffice-delivery/`. Without a session it goes to the login page.

The session cookies are `Secure`, which browsers accept on `localhost`. Safari does not, so use Chrome or Firefox locally.

## Deployment

A push to `main` deploys the frontend to GitHub Pages (`https://gh0st1608.github.io/backoffice-delivery/`) and the BFF to Render. Each one has its own workflow and is deployed only when its files change.

The session cookies are `SameSite=None; Secure; Partitioned`, because the two are on different sites. Logging in needs Chrome or Edge 114, Firefox 141, Safari 26.2 or later.

### One-time setup

Render, as a Web Service connected to this repository:

- Branch `main`, root directory empty, region Virginia, auto-deploy off, health check path `/health`.
- Build command: `corepack enable && pnpm install --frozen-lockfile && pnpm --filter bff build`.
- Start command: `pnpm --filter bff start:prod`.
- Environment variables: `AUTH_SERVICE_URL`, `SHOP_SERVICE_URL`, `ORDER_SERVICE_URL` and `PAYMENT_SERVICE_URL` (all four are the API Gateway URL), `WEB_ORIGIN` (`https://gh0st1608.github.io`, with no path or final slash), `HTTP_TIMEOUT_MS`, `HTTP_GET_RETRY_DELAYS_MS` and `INTERNAL_API_KEY`. Render sets `PORT`, and `.node-version` sets the Node version.

GitHub, in the repository settings:

- Pages: source "GitHub Actions".
- Actions variable `NEXT_PUBLIC_BFF_URL`: the Render URL, with no final slash. Without it the build on `main` fails.
- Actions secret `RENDER_DEPLOY_HOOK_URL`: the deploy hook of the Render service.

The free plan of Render stops the BFF after 15 minutes without traffic, and it takes about a minute to start again. Until then the backoffice shows "Servicio no disponible".
