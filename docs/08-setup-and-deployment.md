# 08 · Local Setup, Testing & Deployment (all free)

Written for Windows (PowerShell). Mac/Linux commands are the same unless noted.

## Part A — One-time installs

| Tool | Get it | Check |
|---|---|---|
| **Node.js 24 LTS** (includes npm) | nodejs.org → LTS installer, or `nvm-windows` | `node -v` → v24.x |
| **Git** | git-scm.com | `git --version` |
| **VS Code** | code.visualstudio.com | – |
| VS Code extensions | ESLint, Prettier, Tailwind CSS IntelliSense, MongoDB for VS Code, Playwright Test, YAML | – |
| **GitHub account** | github.com | – |
| **MongoDB Atlas account** | mongodb.com/atlas (free, no card needed for M0) | – |

Optional: **MongoDB Compass** (free GUI to look inside your database).

## Part B — Free accounts to create (5 minutes each)

1. **MongoDB Atlas** → create project "abkyakarun" → **Create cluster → M0 Free** → region **Mumbai (ap-south-1)** (closest to students).
   - *Database Access* → add user `abkyakarun_app` with a strong generated password.
   - *Network Access* → for local dev add your current IP. For Vercel add `0.0.0.0/0` (Vercel has no fixed IPs; the strong password + TLS protect you).
   - *Connect → Drivers* → copy the connection string `mongodb+srv://…`. Add the database name `abkyakarun` before the `?`.
2. **Brevo** (or Resend) → create an API key / SMTP key for sending password-reset emails. Verify your sender email.
3. **Cloudflare Turnstile** → add a site (`localhost` for now) → copy *site key* and *secret key*. (Cloudflare provides test keys for local development too.)
4. **Sentry** (optional at first) → create two projects (React, Node) → copy DSNs.
5. **Vercel** → sign up with GitHub.

## Part C — Run it locally

```powershell
git clone https://github.com/<your-username>/abkyakarun.git
```
```powershell
cd abkyakarun
```
```powershell
npm install
```

Create your env files from the examples:

```powershell
Copy-Item apps/api/.env.example apps/api/.env
```
```powershell
Copy-Item apps/web/.env.example apps/web/.env
```

**`apps/api/.env`**

```ini
NODE_ENV=development
PORT=4000
APP_URL=http://localhost:5173
MONGODB_URI=mongodb+srv://abkyakarun_app:<password>@<cluster>.mongodb.net/abkyakarun?retryWrites=true&w=majority
JWT_SECRET=<64+ random characters>
COOKIE_NAME=akk_session
BCRYPT_COST=12
MAIL_PROVIDER=brevo            # brevo | resend | console (console = print emails in terminal)
MAIL_API_KEY=<key>
MAIL_FROM="AbKya <no-reply@your-domain>"
TURNSTILE_SECRET=<secret or Cloudflare test secret>
SENTRY_DSN=
```

Generate a strong `JWT_SECRET`:

```powershell
node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"
```

**`apps/web/.env`**

```ini
VITE_SITE_URL=http://localhost:5173
VITE_TURNSTILE_SITE_KEY=<site key or Cloudflare test site key>
VITE_SENTRY_DSN=
```

Start everything:

```powershell
npm run dev
```

- Website → http://localhost:5173
- API → http://localhost:4000/api/v1/health (should say `{"ok":true,"db":"up"}`)
- In dev, Vite proxies `/api/*` to port 4000, so the cookie works exactly like production (same origin).

> **No internet / no Atlas yet?** Set `MAIL_PROVIDER=console` and run a local MongoDB (`docker run -d -p 27017:27017 mongo:8`, then `MONGODB_URI=mongodb://localhost:27017/abkyakarun`).

### Working on content

```powershell
npm run content:new -- degree btech-ece
```
```powershell
npm run content:check
```

Edit the new YAML file, run the check until it's green, open a pull request, and get a second person to verify the sources.

## Part D — Testing

| Command | What it checks |
|---|---|
| `npm run lint` | Code style and common bugs |
| `npm run typecheck` | TypeScript errors in all workspaces |
| `npm test` | Unit + API integration tests (API uses an in-memory MongoDB, no Atlas needed) |
| `npm run content:check` | Every content file: schema, sources, links, freshness, banned words |
| `npm run test:e2e` | Browser tests: register → bookmark → see in wishlist → logout; forgot password; search; Lite mode |
| `npm run build` then `npm run preview` | Production build on http://localhost:4173 |

**Manual test on a real phone:** run `npm run dev -- --host`, find your PC's IP with `ipconfig`, open `http://<that-ip>:5173` on your phone (same Wi-Fi). In Chrome DevTools, also test with *Network: Slow 4G* and *CPU: 4× slowdown*.

## Part E — Deploy (free)

1. **Push to GitHub** (private or public repo).
2. **Vercel → Add New Project → import the repo.** Vercel reads `vercel.json`:

   ```json
   {
     "buildCommand": "npm run build",
     "outputDirectory": "apps/web/build/client",
     "rewrites": [{ "source": "/api/(.*)", "destination": "/api" }],
     "headers": [
       { "source": "/data/(.*)", "headers": [{ "key": "Cache-Control", "value": "public, max-age=3600, stale-while-revalidate=86400" }] }
     ]
   }
   ```

   (The exact output folder depends on the React Router build config; adjust once after the first build.)
3. **Environment variables** (Vercel → Project → Settings → Environment Variables): everything from `apps/api/.env` and `apps/web/.env`, with `NODE_ENV=production` and `APP_URL` / `VITE_SITE_URL` set to your Vercel URL (later your domain). Use **separate** Atlas databases for Preview (`abkyakarun_preview`) and Production (`abkyakarun`).
4. **Deploy.** Every push to `main` → production. Every pull request → its own preview URL (great for showing changes to testers).
5. **Turnstile:** add your Vercel domain to the Turnstile site's allowed hostnames.
6. **Custom domain (optional, the only paid item):** buy `abkyakarun.in` → Vercel → Domains → add → follow the DNS instructions. HTTPS is automatic.

### Post-deploy checklist

- [ ] `/api/v1/health` returns OK on the live URL
- [ ] Register, log in, bookmark, log out, log in again → bookmark still there
- [ ] Forgot password email arrives (check spam) and the link works once only
- [ ] Logged-out bookmark → login sheet → returns and saves
- [ ] Lighthouse mobile ≥ 90 Performance, ≥ 95 Accessibility, 100 SEO on a degree page
- [ ] Landing in Lite mode on a low-end phone feels instant
- [ ] `sitemap.xml` reachable; submit it in **Google Search Console** (free)
- [ ] Sentry receives a test error; analytics shows a visit
- [ ] Privacy, Terms, Disclaimer pages live and linked in footer and register form
- [ ] Atlas: alerts on (storage > 80%, connections), automatic backups noted (M0 has limited backup — export important collections weekly with a GitHub Action or `mongodump`)

### Plan B hosting (if you outgrow Vercel Hobby)

- Web: **Cloudflare Pages** (static build output works as-is).
- API: **Render / Koyeb / Railway** free or cheap tier using `npm start` (the same Express app). Then point `/api` from the web host to the API host (proxy/rewrite) to keep cookies same-origin.
