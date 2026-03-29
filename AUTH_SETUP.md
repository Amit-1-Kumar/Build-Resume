# Authentication Setup

This project uses Supabase Auth for:

- Email and password login
- Google OAuth
- Apple sign-in on Apple devices

## 1. Add local environment variables

1. Copy [.env.example](./.env.example) to `.env` or `.env.local`.
2. Add your Supabase project values:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
VITE_ENABLE_GOOGLE_AUTH=true
VITE_ENABLE_APPLE_AUTH=false
```

You can find the Supabase values in `Settings > API`.
Turn each `VITE_ENABLE_*_AUTH` flag on only after the matching provider is enabled in Supabase.

## 2. Configure Supabase URL settings

In your Supabase project:

1. Open `Authentication > URL Configuration`.
2. Set `Site URL` to your production app URL.
3. Add redirect URLs for the environments you use.

Recommended redirect URLs for this app:

- `http://localhost:5173`
- `http://localhost:5173/builder`
- `https://your-production-domain.com`
- `https://your-production-domain.com/builder`

This app sends OAuth users back to `/builder` after sign-in, so that route must be allowed.

## 3. Enable Email auth

1. Open `Authentication > Providers`.
2. Enable `Email`.
3. Choose whether email confirmation is required for sign-up.

If email confirmation is enabled, new users will need to confirm their email before they can log in with password auth.

## 4. Enable Google auth

1. Open `Authentication > Providers > Google`.
2. Copy the callback URL shown there.
3. In Google Cloud / Google Auth Platform, create an OAuth client for a web app.
4. Add the Supabase callback URL as an authorized redirect URI.
5. Add the Google client ID and client secret back into the Supabase Google provider settings.
6. Set `VITE_ENABLE_GOOGLE_AUTH=true` in your environment.

## 5. Enable Apple auth

1. Open `Authentication > Providers > Apple`.
2. Follow the Supabase Apple setup guide to collect:
   - Team ID
   - Services ID
   - Key ID
   - Private key
3. In Apple Developer, configure Sign in with Apple for the web and use the Supabase callback URL where required.
4. Paste the Apple credentials into the Supabase Apple provider settings.
5. Set `VITE_ENABLE_APPLE_AUTH=true` after the provider is enabled.

## 6. Run the app

```bash
npm install
npm run dev
```

Then open `http://localhost:5173`.

## Relevant files

- `src/context/AuthContext.jsx`
- `src/lib/authProviders.js`
- `src/lib/supabase.js`
- `src/pages/Login.jsx`
- `src/pages/Signup.jsx`
- `.env.example`
