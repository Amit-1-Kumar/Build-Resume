# Resume Builder

A React resume builder with live editing, template selection, PDF export, and Supabase-powered authentication.

## Features

- Interactive resume builder
- Live preview while editing
- Multiple resume templates
- PDF export
- Responsive layout
- Email/password authentication
- Google and Apple sign-in

## Tech Stack

- React
- React Router
- Framer Motion
- jsPDF
- html2canvas
- Supabase Auth

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

1. Install dependencies:

```bash
npm install
```

2. Copy `.env.example` to `.env` or `.env.local`.

3. Add your Supabase values:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
VITE_ENABLE_GOOGLE_AUTH=true
VITE_ENABLE_APPLE_AUTH=false
```

4. Start the app:

```bash
npm run dev
```

5. Open `http://localhost:5173`

## Authentication Setup

The frontend auth flow is already connected in the app. To finish setup, configure your providers in Supabase.

- Full setup guide: [AUTH_SETUP.md](./AUTH_SETUP.md)
- Environment template: [.env.example](./.env.example)

Supported auth methods:

- Email/password
- Google OAuth
- Apple sign-in

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Home page |
| `/builder` | Resume builder |
| `/templates` | Template selection |
| `/preview` | Resume preview |
| `/auth` | Redirects to login |
| `/login` | Sign in page |
| `/signup` | Registration page |

## Project Structure

```text
src/
  components/
  context/
  lib/
  pages/
  styles/
  theme/
  utils/
```

Important auth files:

- `src/context/AuthContext.jsx`
- `src/lib/supabase.js`
- `src/pages/Login.jsx`
- `src/pages/Signup.jsx`

## Available Scripts

- `npm run dev` starts the Vite dev server
- `npm run build` creates a production build
- `npm run preview` previews the production build
- `npm run lint` runs ESLint

## Notes

- The app stores auth state through a shared auth context.
- The navbar recognizes the signed-in user and shows a sign-out action.
- The Apple button is shown only on Apple devices.
- Provider secrets should stay in Supabase or the provider dashboards, not in committed frontend files.

## Verification

The project builds successfully with:

```bash
npm run build
```
