# SportLink

SportLink is an Android-first app for all-sports matchmaking and equipment-owner home hosting. The roadmap covers singles, doubles, team-versus-team, and casual group games.

## Local development

Use Node.js 22.13 or later and npm.

```powershell
npm ci
npm start
```

Press **A** for a running Android emulator or an attached device with compatible Expo Go. Press **W** for the browser preview. Run `npm run typecheck` to check TypeScript.

Phase 0 uses Expo SDK 57 and NativeWind 4.2.7. The launch screen runs without backend credentials.

## Project structure

| Path | Purpose |
| --- | --- |
| `src/app/` | Expo Router routes and root layout |
| `src/lib/` | Shared integrations, including the Supabase client |
| `supabase/migrations/` | Versioned PostgreSQL schema and PostGIS setup, scheduled for Phase 1 |
| `supabase/functions/` | Server-side Edge Functions for later phases |

## Environments

Copy `.env.example` to `.env.local` and use the URL and publishable key from the Supabase project's Connect panel when a development project is available. Use a separate project and its own public configuration for staging.

Keep privileged keys in the server environment. The local Edge Functions template lives at `supabase/functions/.env.example`. Both templates are tracked in Git, and populated environment files are ignored.
