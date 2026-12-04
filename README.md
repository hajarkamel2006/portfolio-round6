# PortfolioGenie

Turn a CV or a GitHub username into a shareable portfolio, with no sign-up.

## Features

- **Two ways to start:** upload a CV (PDF or DOCX, up to 5 MB) or enter a GitHub username to read public repositories.
- **AI-assisted CV reading:** Google Gemini structures the CV. If AI is unavailable, a built-in rule-based parser takes over.
- **Completeness score:** shows what is missing and what to improve.
- **Live editor:** edit the content and see the result immediately.
- **Customization:** 6 templates, 4 accent colours and 5 backgrounds.
- **Sharing:** a portable link that carries the portfolio itself, so no database is needed.
- **History:** search, edit, duplicate and delete portfolios saved in the browser.
- **Arabic and English interface**, right-to-left content and dark mode.

## How it works

Home → Source → Analysis → Editor → Publish → Live & Share

## Tech stack

- Next.js 16 and React 19
- Tailwind CSS 4
- Payload CMS 4 (beta), for the optional cloud accounts and pages
- Google Gemini API
- GitHub public REST API
- unpdf and fflate for reading CV files
- localStorage for drafts and history

## Getting started

Requirements: Node.js 24.22.3 or newer in the 24 line (or 26.13.1+), and pnpm.

```bash
git clone https://github.com/hajarkamel2006/portfolio-round6.git
cd portfolio-round6
pnpm install
pnpm dev
```

Then open http://localhost:3000.

The `dev` script uses Unix shell syntax. On Windows, run it from WSL, or run `pnpm exec next dev` instead.

### Optional: enable AI

Create a file named `.env.local` in the project root:

```bash
GEMINI_API_KEY=your_key_here
# GEMINI_MODEL=gemini-2.5-flash
```

You can get a key from [Google AI Studio](https://aistudio.google.com). Do not commit this file.

Without a key the app still works, using the built-in parser.

## Tests

```bash
node --test tests/*.test.mjs
```

## Project structure

```text
src/
  app/           Next.js pages and API routes
  components/    UI, grouped by screen (home, source, analysis, editor, publish, portfolio)
  hooks/         App state and journey logic
  lib/           CV and GitHub extraction, AI, validation, sharing, translations
  data/          Sample portfolios, themes and journey steps
  collections/   Payload CMS collections
tests/           Automated tests
```

More technical notes are in [PORTFOLIOGENIE.md](PORTFOLIOGENIE.md). Parts of that file describe an earlier version of the app.

## Privacy

- CV files are read in the browser.
- When AI is enabled, the extracted CV text is sent through the app's server route to Google Gemini. On the free tier, Google may use submitted content to improve its products.
- Anyone who has a share link can read the portfolio inside it.

## Current limitations

- Share links are long, fixed snapshots. Editing a portfolio requires copying a new link.
- History stays in one browser and is lost if site data is cleared.
- The limit of 3 AI builds is counted in the browser, so it is not a security measure.
- The AI route has no server-side rate limit.

## Team

- Hajar Kamel (Team Leader)
- Malak Mohamed Salah
- Mohamed Abdelmoneim
- Amira Mohamed
- Lamiaa Mamdouh
