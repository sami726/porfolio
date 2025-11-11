# Samuele Efrem – Portfolio

A personal portfolio built with Next.js App Router, TypeScript, Tailwind CSS, shadcn-style UI components, next-themes, react-hook-form + zod, framer-motion, and a Resend-backed contact form with mailto fallback.

## Tech
- Next.js (App Router, TypeScript)
- Tailwind CSS + shadcn-style UI primitives (Button, Card, Badge, Sheet, Dialog, Input, Textarea, Switch)
- next-themes (system default)
- react-hook-form + zod (client validation)
- framer-motion (subtle transitions)
- Resend (server action) with mailto fallback
- ESLint + Prettier
- Vitest + Testing Library

## Getting Started
1. Install dependencies:
```bash
pnpm install # or npm install / yarn
```

2. Run dev server:
```bash
pnpm dev
```

3. Open http://localhost:3000

## Environment
- Create an `.env.local` and set:
```bash
RESEND_API_KEY=your_resend_key_here
```
- If `RESEND_API_KEY` is not set, the contact form server action returns a `mailto:` link and the browser opens your email client with a prefilled message.

## Project Structure
- `app/` – App Router routes and layout
- `components/` – UI and domain components
- `components/ui/` – shadcn-style primitives
- `data/` – Content data (edit here to update the site)
- `providers/` – Theme provider
- `public/` – Static assets (place `resume.pdf`, `og.png` here)

## Routes
- `/` – Home: hero, skills preview, featured projects, experience preview, contact CTA
- `/projects` – All projects grid
- `/experience` – Timeline
- `/contact` – Contact form (client zod validation + server action)
- `/resume` – Redirects to `/resume.pdf`

## Commands
- `dev` – Run development server
- `build` – Production build
- `start` – Start production server
- `lint` – ESLint + Prettier check
- `test` – Vitest unit tests

## Accessibility
- Skip-to-content link
- Keyboard-accessible nav
- Proper landmarks, headings, aria labels
- Focus-visible rings and contrast-friendly colors

## SEO
- App `metadata` with OpenGraph/Twitter
- `sitemap.xml` and `robots.txt`
- Reference OG image at `/og.png`

## Deployment (Vercel)
1. Push to GitHub
2. Import project on Vercel
3. Set Environment Variable `RESEND_API_KEY`
4. Deploy

## Notes
- Add your actual `public/resume.pdf` and `public/og.png` (placeholder not included).
- Edit data under `data/` to customize profile, skills, projects, and experience.


