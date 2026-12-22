# Premkumar Gaikwad — Developer Portfolio

Minimal, modern light-theme personal portfolio website built with React, Vite, JavaScript, and CSS.

## Live Preview

- **Live Portfolio (Vercel):** https://premkumar-portfolio-azure.vercel.app
- **Featured Projects:**
  - **Expense Tracker** (`LedgerLeaf`): https://expense-tracker-frontend-six-chi.vercel.app ([Source](https://github.com/Techie303/expense-tracker))
  - **Weather Forecast App**: https://weather-forecast-app-delta-sepia.vercel.app ([Source](https://github.com/Techie303/weather-forecast-app))
- **Resume (PDF):** https://premkumar-portfolio-azure.vercel.app/Premkumar_Gaikwad_Resume.pdf

## Sections

1. **Navbar** — Sticky, responsive navigation (`Home`, `About`, `Skills`, `Projects`, `Education`, `Contact`) with active section scroll-spy and `Hire Me` button.
2. **Hero** — Introduction, `View Projects` and `Get In Touch` CTAs, plus GitHub, LinkedIn, and Resume PDF links.
3. **About** — B.Tech CS & IT background, practical development focus, internship objective, verified profile card, and `Download Resume (PDF)` button.
4. **Skills** — Five categorized cards (`Programming Languages`, `Frontend Development`, `Backend Development`, `Databases`, `Tools and Technologies`).
5. **Projects** — Featured **Expense Tracker** (`LedgerLeaf`) and **Weather Forecast App** with live screenshots, problem solved, verified features/stack, `Live Demo`, and `GitHub` links, plus **Job Application Tracker** (`In Development`).
6. **Education** — Ajeenkya D. Y. Patil University (`B.Tech — Computer Science & IT`, `2025 – 2029`).
7. **Contact** — Email, phone, location (`Pune, Maharashtra, India`), `Send Email`, `Download Resume`, `GitHub`, and `LinkedIn` actions.
8. **Footer** — Name, designation, navigation links, social links, and copyright year.

## Local Development

```bash
npm install
npm run dev      # Start Vite development server
npm run build    # Create production build in dist/
npm run preview  # Preview production build locally
```

## Replacing the Resume PDF

Replace `public/Premkumar_Gaikwad_Resume.pdf` with an updated PDF using the same filename (no code changes needed).

## Deploying to Vercel

1. Import this repository in [Vercel](https://vercel.com/new).
2. Confirm defaults (no environment variables required):
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Click **Deploy**. `vercel.json` handles security headers, immutable caching for hashed assets, and SPA routing while leaving `/favicon.svg` and `*.pdf` downloads intact.
