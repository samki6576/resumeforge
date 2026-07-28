# resumeforge — Vercel Deployment Debug Report

A chronological log of every error hit while deploying `samki6576/resumeforge` (React client + Express/MongoDB backend) to Vercel, what caused each one, where it lived, and how it was fixed.

---

## 1. Build failed: "Invalid vercel.json file provided"

**Where:** Vercel build step, before any code even ran.

**Cause:** `vercel.json` had been saved with a **UTF-8 byte-order-mark (BOM)** — three invisible bytes (`\xEF\xBB\xBF`) at the very start of the file, before the opening `{`. Vercel's JSON parser is strict and rejects a leading BOM, even though the JSON was otherwise valid and looked fine in most editors. Several other dotfiles in the repo (`.env`, `.gitignore`, `.npmrc`, `.vercelignore`) had the same BOM, likely from how they were originally saved/exported.

**Fix:** Stripped the BOM and re-saved `vercel.json` as plain UTF-8 (no BOM).

---

## 2. Build succeeded, but homepage and API both 404'd

**Where:** `vercel.json`

**Cause:** The `builds` array only had an entry for `api/index.js` (`@vercel/node`). There was **no builder for the React client**, so `client/build/` was never produced during the Vercel build — even though `routes` tried to serve from it.

**Fix:** Added a second builder using `@vercel/static-build` pointing at `client/package.json` with `distDir: "build"`, so the client actually gets built.

---

## 3. Homepage still 404'd after adding the client builder

**Where:** `vercel.json` → `routes`

**Cause:** The catch-all route was:
```json
{ "src": "/(.*)", "dest": "/client/build/" }
```
For a request to `/`, the capture group `$1` was empty, so this resolved to the **folder path** `/client/build/` rather than a file. Vercel's legacy `routes` engine doesn't auto-resolve directories to `index.html`, so it 404'd immediately.

**Fix (interim):** Added `{ "handle": "filesystem" }` before the catch-all, and pointed the catch-all explicitly at `/client/build/index.html`.

---

## 4. Migrated off legacy `builds`/`routes` entirely

**Where:** `vercel.json`

**Reasoning:** The legacy `builds`/`routes` format kept producing path-resolution edge cases even when configured per Vercel's own documented patterns (confirmed by the CLI version in use: `Vercel CLI 55.0.0`). Rather than keep patching it, switched to the modern, simpler config:
```json
{
  "buildCommand": "cd client && npm install && npm run build",
  "outputDirectory": "client/build",
  "rewrites": [
    { "source": "/api/(.*)", "destination": "/api" },
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```
`rewrites` (unlike `routes`) checks the filesystem for a real file first automatically, so no explicit `"handle": "filesystem"` step was needed. `api/index.js` is auto-detected as a serverless function with zero-config, no `builds` entry required.

Also removed `"homepage": "."` from `client/package.json` — it was making CRA emit relative asset paths (`./static/js/...`), which is unnecessary and risky once serving from the domain root; the build log itself flagged this.

---

## 5. 500 crash on every request: "This Serverless Function has crashed"

**Where:** Root-level `server.js`

**Cause:** Runtime log showed:
```
No exports found in module "/var/task/server.cjs".
Did you forget to export a function or a server?
```
The Vercel Project's **Framework Preset** was set to something other than "Other" (likely an auto-detected Node/Express preset). This made Vercel auto-wrap the root `server.js` (referenced via `package.json`'s `main`/`start`) as a serverless function — but `server.js` just does `require('./server/server')` and calls `.listen()` internally; it doesn't export a request handler, so Vercel had nothing to invoke.

**Fix:**
- Changed Framework Preset to **"Other"** in Vercel → Settings → General.
- As a safety net, excluded `server.js` (root), `Procfile`, `Dockerfile`, and `health-check.js` from the deployment via `.vercelignore`, since they're only needed for other hosts (Heroku/pxxl/Docker).

---

## 6. Login returned 500: `ReferenceError: name is not defined`

**Where:** `api/index.js`, login handler, line ~68

**Cause:** The login route only destructured `email` and `password` from `req.body`, but the response tried to return `user: { id: user._id, name, email }` — referencing a bare `name` variable that was never defined in that function's scope (it only existed in the separate register handler). This threw synchronously inside the `try` block and was caught, producing a generic `500: Server error`.

**Fix:** Changed the response to pull the field off the actual document: `user: { id: user._id, name: user.name, email: user.email }`.

---

## 7. `GET /api/auth/me` returned 404

**Where:** `api/index.js`

**Cause:** This route simply didn't exist yet in the hand-written `api/index.js` — the frontend expected it (to restore/validate a session) but the backend never defined it.

**Fix (interim):** Added a `/api/auth/me` handler directly to `api/index.js` that verifies the JWT and returns the user. (This was later superseded by item 9 below.)

---

## 8. Login intermittently 500'd: `MongooseError: Operation users.findOne() buffering timed out after 10000ms`

**Where:** `api/index.js` / `server/server.js` — MongoDB connection setup

**Cause:** `mongoose.connect(...)` was called once at module load, fire-and-forget (`.then().catch()`), with nothing awaiting it before request handlers ran. On a serverless **cold start**, a fresh function instance has no DB connection yet; if a query runs before the connection finishes, Mongoose buffers it for up to 10 seconds, then times out. MongoDB Atlas Network Access was already correctly set to `0.0.0.0/0`, so it wasn't a whitelist issue — purely a race condition between "function starts" and "connection completes."

**Fix:** Added a `connectDB()` helper with a module-scope `isConnected` cache, and an Express middleware that `await`s it before calling `next()` on every request:
```js
let isConnected = false;
async function connectDB() {
    if (isConnected && mongoose.connection.readyState === 1) return;
    await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 8000 });
    isConnected = true;
}
app.use(async (req, res, next) => {
    try { await connectDB(); next(); }
    catch (err) { res.status(503).json({ message: 'Database unavailable, please try again' }); }
});
```
This guarantees every request waits for a real connection (fast on warm instances, bounded on cold ones) instead of racing Mongoose's internal query-buffering timeout.

---

## 9. `POST /api/ai/generate-bullets` returned 404

**Where:** `api/index.js`

**Cause:** `api/index.js` was a hand-written, incomplete duplicate of the real backend. It only had `register`/`login`/`me`/`test`/`health` manually copied in — it never included the `/api/resume` or `/api/ai` route groups at all, even though a complete, correct implementation of all of this already existed in `server/server.js` + `server/routes/{auth,resume,ai}.js`.

**Fix:** Replaced the entire contents of `api/index.js` with a single delegation line:
```js
module.exports = require('../server/server');
```
`server/server.js` already exports the Express `app` and guards `app.listen()` behind `require.main === module`, so it's safe to `require()` as a Vercel function without accidentally starting a listener. This instantly restored `resume` CRUD and all three `ai` endpoints (`generate-bullets`, `generate-summary`, `suggest-skills`) without hand-copying more routes.

---

## 10. Still 404 (then 500) on `generate-bullets` immediately after the delegation fix

**Where:** Vercel build cache

**Cause:** Vercel had "Restored build cache from previous deployment" on the build right after the `api/index.js` structural change — the function bundle appeared stale relative to the actual source.

**Fix:** Redeployed via Deployments → **⋯** → Redeploy, with **"Use existing Build Cache" unchecked**, forcing a fully clean rebuild.

---

## 11. After the clean rebuild: `Cannot find module '../server/server'`

**Where:** `.vercelignore`

**Cause:** This was a self-inflicted regression from the fix in item 5. The `.vercelignore` entry:
```
server.js
```
was meant to exclude only the **root** `server.js` (used by Heroku/pxxl/Docker). But ignore-file patterns without a leading slash match by **filename anywhere in the repository**, so this same line also matched — and excluded — `server/server.js`, the actual Express app that `api/index.js` now depended on entirely. The file was silently missing from the deployment bundle.

**Fix:** Anchored the pattern to the repo root with a leading slash:
```
/server.js
```
so it only matches the top-level file, not the nested `server/server.js`.

---

## Summary table

| # | Symptom | Root cause | File |
|---|---|---|---|
| 1 | Build fails: "Invalid vercel.json" | UTF-8 BOM at start of file | `vercel.json` |
| 2 | Build OK, everything 404s | No client builder configured | `vercel.json` |
| 3 | Homepage 404 | Route destination pointed at a folder, not a file | `vercel.json` |
| 4 | General fragility | Legacy `builds`/`routes` format | `vercel.json` |
| 5 | 500: function crashed, no exports | Framework Preset wrapped root `server.js` as a function | Vercel project settings + `server.js` |
| 6 | Login 500s | `name` referenced but never defined | `api/index.js` |
| 7 | `/api/auth/me` 404 | Route never implemented | `api/index.js` |
| 8 | Login intermittently 500s (buffering timeout) | DB connection not awaited before queries | `api/index.js` / `server/server.js` |
| 9 | `generate-bullets` 404 | Route group never implemented in the deployed file | `api/index.js` |
| 10 | Still failing right after fix #9 | Stale Vercel build cache | Vercel build cache |
| 11 | `Cannot find module '../server/server'` | Overly broad `.vercelignore` pattern excluded a same-named nested file | `.vercelignore` |

## Recurring lessons for next time

- **Always save config files as UTF-8 without BOM.**
- **`.vercelignore` (and `.gitignore`) patterns without a leading `/` match by filename anywhere in the repo** — anchor root-only exclusions with `/`.
- **Prefer modern `rewrites`/`outputDirectory` over legacy `builds`/`routes`** for new Vercel projects — fewer path-resolution edge cases.
- **Set Framework Preset to "Other"** for a custom Express + CRA monorepo, or Vercel may auto-wrap unrelated root files as functions.
- **Never fire-and-forget a DB connection in a serverless function** — always `await` it (with caching) before handling a request.
- **When re-architecting an entry point (like delegating `api/index.js`), redeploy without build cache once**, to rule out stale-bundle false negatives.
