# AI Doctor — Web frontend

Phase 1 and Phase 2 website for AI Doctor. It talks to the FastAPI service in [ai_health_assistant_backend](https://github.com/gullhassanmalik6/ai_health_assistant_backend) through `/api/v1`. No AI keys or database secrets live here.

```
frontend/
├── src/
│   ├── pages/          Splash, auth, profile setup, dashboard, specialists…
│   ├── components/     Shell, logo, form bits
│   ├── api.js          REST client
│   └── data.js         Specialists and health tips
├── index.html
└── package.json
```

## Run

From this folder:

```powershell
npm install
npm run dev
```

Open http://127.0.0.1:8080

The Vite dev server proxies `/api` to `http://127.0.0.1:8000`. Keep the backend running for real login/register.

## Preview without Firebase

If the API is not configured yet, use **Explore the dashboard in preview mode** on the login screen. That unlocks Phase 2 screens locally. It does not create a production account.

## Screens

**Phase 1:** splash, onboarding, login, sign up, forgot password, 3-step profile setup, success.

**Phase 2:** home dashboard, specialists grid + detail, search, recently visited, health tips, daily insight / health score, emergency SOS, premium, profile, chat shell (full model replies are Phase 3).
