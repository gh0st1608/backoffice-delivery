# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog 1.1.0](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- App shell with header, side navigation and main area in `src/shared/ui`. Every panel page renders inside it.
- Base theme tokens (colors, radii and font) in `globals.css`. They give the UI one shared palette.
- NestJS 11 BFF in `bff/`, registered as a pnpm workspace package. It sits between the frontend and the backend services.
- `GET /health` endpoint in the BFF returning `{ "status": "ok" }`. It lets us check that the service is up.
- Per-environment config in the BFF: `PORT` (default 4000), the four service URLs (`AUTH_SERVICE_URL`, `SHOP_SERVICE_URL`, `ORDER_SERVICE_URL`, `PAYMENT_SERVICE_URL`), `WEB_ORIGIN`, `HTTP_TIMEOUT_MS`, `HTTP_GET_RETRY_DELAYS_MS` and `INTERNAL_API_KEY`. Service URLs must use `http` or `https`. The BFF refuses to start if a required value is missing or fails validation.
- Namespaced settings in the BFF with `registerAs`: `services`, `http`, `apiKey` and `web`. They are typed and injected where needed, and the key stays apart from the other settings.
- `bff/.env.example` listing the BFF variables in sections. It documents what each environment must define.
- Per-service HTTP client in the BFF with a base URL for each service. Locally each service has its own port; in production all four can point to the API Gateway.
- Typed response envelopes in the client. It returns the content of `Data`; a missing or `null` `Data` returns `undefined` and logs a warning, and a success response that is not JSON becomes 502.
- Error catalog and one global exception filter in the BFF. Backend 4xx keep their status and `{ Error }` body (or get a generic one), 5xx and network errors become 502, and timeouts become 504. Internal causes are logged and never sent to the browser.
- Retries for `GET` requests in the client on 5xx, network errors and timeouts, one per delay in `HTTP_GET_RETRY_DELAYS_MS`, with `HTTP_TIMEOUT_MS` per attempt (200 ms and 400 ms, and 5 s, in the example file). Writes are never retried, so the client does not duplicate orders or payments.
- Auth headers in the client: `X-Internal-Api-Key` on every call and `Authorization: Bearer` when a user token is given. A 403 without a user token becomes 502, because it means the BFF's own key was rejected; a 401 passes through, because auth answers it when it rejects a refresh token.
- "Run the BFF locally" section in `README.md`. It explains the local setup step by step.
- Admin login in the BFF: `POST /auth/login` checks the credentials with the auth service and then the role through `GET /auth/me`. Only users with the `admin` role get in; any other account is logged out at once and receives 403.
- Session cookies set by the BFF: `bo_access` and `bo_refresh`, both `HttpOnly`, `Secure`, `SameSite=None` and `Partitioned`. They work with the frontend and the BFF on different sites, and no other site can send them. Scripts never see the tokens; `bo_refresh` is only sent to `/auth`.
- `POST /auth/refresh`, `POST /auth/logout` and `GET /auth/me` in the BFF. Refresh and `me` check the admin role again, because cookies are set by the client. If auth rejects the refresh with 401, the cookies are cleared. Logout always clears them.
- CORS in the BFF for `WEB_ORIGIN` with credentials, so the browser can send the session cookies.
- Login page at `/login` with its own messages for wrong credentials, accounts without access, too many attempts and service down.
- Session in the frontend. One client for the BFF renews the session once when a call returns 401 and repeats it; tabs share one renewal through `navigator.locks`. A session guard checks `/auth/me` before the panel shows, with a loading indicator and, if the BFF is down, a message with a retry button instead of a redirect to the login. The header has a "Cerrar sesión" button.
- Deployment from `main`: the frontend goes to GitHub Pages as a static export and the BFF to Render, each with its own workflow. Both workflows also run lint and build on every pull request that touches their files.
- `.node-version` with Node 24, used by the workflows and by Render.
- "Deployment" section in `README.md` with the one-time setup of GitHub and Render.
- Architecture notes for `bff/` and code conventions in `CONTRIBUTING.md`. They keep new code aligned with the DDD layers and the code review rules.

### Changed

- Frontend dev server runs on port 3100 (`pnpm dev`), which is where the BFF expects `WEB_ORIGIN`. The BFF URL comes from `NEXT_PUBLIC_BFF_URL`.
- The frontend is served under `/backoffice-delivery/`, also in local. GitHub Pages publishes it under the name of the repository.
- App shell now wraps only the panel pages (the `(panel)` route group). The login page renders without it.
- Page language set to Spanish, title to "Foodstore Backoffice" and a short description added. This replaces the starter metadata.
- Home page reduced to an "Inicio" heading. It replaces the starter template page.
- Theme is light only. The template's dark mode styles and Arial font were dropped.

### Removed

- `start` script of the frontend. `next start` does not work with a static export.
- Starter template images in `public/`. Nothing in the app used them after the home page change.
- Geist font and its `next/font` loading. The theme now uses the system font stack.

### Fixed

- A failed session renewal no longer ends the session unless auth rejects it with 401. If auth is down, times out or answers 429, the cookies are kept so the admin can try again.
- The session guard shows the "Servicio no disponible" message with a retry button when the session cannot be renewed because the service is down or limited. Before, it sent the admin to the login.
- Calls to the BFF stop after 10 seconds. The login and the panel no longer wait forever when the BFF does not answer.
