# Sharjeel Tariq — Portfolio Website

A Next.js portfolio site for Sharjeel Tariq (Full Stack Developer, AI Agent Engineer, SEO Specialist).

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Build for production
```bash
npm run build
npm run start
```

## Deploy
Push this folder to GitHub and import it into Vercel (or Netlify), or run `vercel` from this directory. Point your domain **sharjeeltariq.com** at the deployment.

## Before going live, update:
- Contact email in `app/components/Contact.js` (currently a placeholder: hello@sharjeeltariq.com)
- Social links (GitHub, LinkedIn, Upwork, Fiverr) in `app/components/Contact.js`
- Real project case studies in `app/components/Projects.js` (currently placeholders)
- Double-check the AI school name in `app/components/Education.js` — spelled "Shearian AI School" based on what you provided; correct it if that's not the exact name
<<<<<<< HEAD

## Portfolio assistant

The floating assistant is part of the existing Next.js site. Its FastAPI service lives in the sibling `backend/` directory and is deployed separately; the portfolio remains on Vercel.

### Run locally

1. Start PostgreSQL and create an empty database.
2. In `backend/`, copy `.env.example` to `.env`, set `DATABASE_URL`, and add `GEMINI_API_KEY`. Set `FRONTEND_URL=http://localhost:3000` for local development.
3. From `backend/`, install dependencies and start the API:

   ```powershell
   python -m venv .venv
   .\.venv\Scripts\Activate.ps1
   pip install -r requirements.txt
   uvicorn app.main:app --reload
   ```

4. In `client/`, create `.env.local` with:

   ```text
   NEXT_PUBLIC_ASSISTANT_API_URL=http://localhost:8000
   ```

5. Run the existing Next.js app with `npm run dev`.

To run backend tests, install `backend/requirements-dev.txt` and run `python -m pytest -q` from `backend/`.

The API creates its tables at startup when `DATABASE_URL` is configured. Without database credentials, lead, meeting, and conversation persistence endpoints return an explicit configuration error. Gemini and Tavily features also require their backend API keys. Resend is optional; failed or unavailable email delivery is reported and does not undo a saved inquiry.

### Deploy

- Keep the Vercel project root set to `client/`. Add `NEXT_PUBLIC_ASSISTANT_API_URL` as a Vercel environment variable pointing to the deployed API origin, then redeploy.
- Deploy `backend/` to a Python container host using its `Dockerfile` (or run `uvicorn app.main:app --host 0.0.0.0 --port 8000`). Provide the variables from `backend/.env.example` in the hosting provider's secret manager; do not commit `.env`.
- Use a managed PostgreSQL URL with TLS and a database user scoped to this service. Set `FRONTEND_URL` to the exact production portfolio origin (additional comma-separated origins can be configured when necessary).
- Add `TAVILY_API_KEY` for live external inspiration search and `RESEND_API_KEY` plus a verified `EMAIL_FROM` domain for email notifications.
- Google Calendar is optional. Configure the OAuth client, refresh token, calendar ID, and timezone to enable live availability and booking; otherwise the assistant records meeting requests and explicitly does not say they are booked.

#### Generate a Google Calendar refresh token

1. In Google Cloud Console, enable the Google Calendar API, configure the OAuth consent screen, add your account as a test user if the app is in testing, and create an OAuth client of type **Desktop app**.
2. Download its client JSON into `backend/oauth-client.json` (this filename is Git-ignored).
3. From `backend/`, install development dependencies and run the local consent flow:

   ```powershell
   pip install -r requirements-dev.txt
   python scripts/generate_calendar_token.py
   ```

4. Approve Calendar access in the browser opened on your computer. Copy the printed `GOOGLE_REFRESH_TOKEN` into your local `backend/.env` or backend host's secret manager, then add the matching `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` there as well.

The script requests only Calendar event and free/busy access and never writes the refresh token to a tracked file. Do not paste the token into chat or commit it. For OAuth apps left in Google's **Testing** publishing status, refresh tokens can expire after seven days; publish/configure the consent screen appropriately for ongoing use.

### Maintaining portfolio knowledge

Update `backend/app/data/portfolio.json` when the portfolio changes. Only listed project URLs are rendered as project links; external inspiration URLs are displayed separately as references. Keep private lead and conversation data in the backend database, never in the public frontend bundle.
=======
>>>>>>> e3a64318225089f68ee8bc9489ef1acc415eab7a
