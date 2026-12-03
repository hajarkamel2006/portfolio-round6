# PortfolioGenie

A login-free, local-first interactive portfolio demo built with modular React / JSX components in the existing Next.js project.

## Direct navigation and motion

All six journey tabs are interactive from the first visit. Opening Analysis, Editor, Publish, or Live & Share without a portfolio creates a clearly announced editable example draft. Nothing is published automatically. Live & Share shows an unpublished full preview until the user explicitly publishes.

Local publishing completes immediately without locking navigation or starting a fake network timer. Success stays on the sharing screen; the full preview opens only when explicitly requested with “Open your portfolio.” Analysis can be left at any time, and direct hash links/back navigation use the same rules as the stepper.

Page entrances, staggered viewport reveals, card interactions, and the illustrated resume/project/code background share a lightweight CSS motion system. `useScrollReveal` uses IntersectionObserver and handles new panels with MutationObserver. It falls back to visible content if motion is reduced or observers are unavailable, and print output never hides unrevealed content.

The new default workspace is Aurora. Existing workspace preferences are preserved; Cream and Aurora include the illustrated portfolio canvas, while Crisp Minimal White uses very light line art without colored glows.

## The complete journey

1. **Home:** switch Developer, Designer, Writer, and Marketer personas in the live sample. Open the full sample, browse examples, or start directly with a CV or GitHub username.
2. **Choose source:** select or drop a PDF, DOC, or DOCX up to 5 MB. The demo generates an editable profile from the filename and selected field. A GitHub username generates deterministic sample repositories and activity, with no OAuth.
3. **Analysis:** animated progress, ranked sample work, editable skill pills, and inline fixes for descriptions, illustrated covers, and live links. Completeness updates instantly.
4. **Content:** edit every field with a live preview. Rewrite bios and descriptions in Concise & Punchy, Impact & Metrics, or Friendly & Story-driven styles. Undo suggestions and toggle sections.
5. **Customize:** select Modern, Classic, or Minimal; change accent color and canvas; check a slug against local History; publish without an account.
6. **Live & share:** inspect the full portfolio, copy a working portable snapshot link, and see resume/LinkedIn placement instructions.

## Themes

Use **Workspace** in the header at any time:

- Soft Daylight Cream
- Subtle Grid Slate
- Aurora Pastel Glow
- Warm Sand
- Crisp Minimal White

Workspace backgrounds crossfade. The workspace preference is saved separately from each portfolio's canvas.

## History and sharing: important distinctions

- Drafts are created when analysis starts or an example is used.
- History is saved under `portfoliogenie.history.v2` in `localStorage`.
- History supports preview/view, edit, duplicate, delete, search, and status filters.
- The count badge includes drafts and published portfolios.
- Clearing site data removes local History. Storage errors are surfaced in the interface.
- Shared URLs use the app's actual origin and `/view#portfolio=...`. The fragment contains a sanitized, portable JSON snapshot; no backend record or login is needed.
- Hidden sections and unfeatured projects are omitted from copied snapshots.
- Same-browser live views update through storage events when a published record is edited.
- On another device, the copied URL remains a snapshot. Copy a new link after changes. Existing snapshot links cannot be revoked by deleting local History.
- `portfoliogenie.app/your-slug` is a clearly labeled preview address, not a claim that this app owns that domain.
- Long snapshot links may exceed external platforms' link limits. A backend short-link service is needed for short, centrally updated addresses.

## Optional Gemini AI build (free tier)

When a `GEMINI_API_KEY` is set, uploading a CV sends its extracted text once to `/api/ai/cv`, a Next.js API route that asks Google Gemini to structure the portfolio. Without a key the same upload falls back to the built-in parser, so the app always works.

- Get a free key at https://aistudio.google.com (Create API key, no card needed).
- Copy `.env.example` to `.env.local` and paste the key as `GEMINI_API_KEY`. The key stays server-side; never prefix it with `NEXT_PUBLIC_` and never commit `.env.local`.
- The model is instructed to extract and tidy only what the CV says, never to invent facts, and both server and client re-validate its reply before it becomes a draft.
- Each browser gets 3 AI builds (localStorage counter `portfoliogenie.aiUses.v1`, a friendly cap rather than a hard paywall). After that, uploads fall back to the built-in parser.
- The free tier has its own per-minute/per-day quota; when it is exhausted the API returns a quota error and the app falls back to the parser. On the free tier, Google may use submitted content to improve its products.

## Intentional mock behavior

CV text is read locally in the browser (PDF via unpdf, DOCX via fflate) and is only uploaded to the app's own `/api/ai/cv` route when a Gemini key is configured.
Writing suggestions in the editor are local functions, not calls to an external AI service. Metrics-style suggestions use a placeholder for a verified result rather than inventing achievements.
Example project links open relevant, real public resources. Sample identities are fictional.
Illustrated covers are built-in decorative layouts, not uploaded screenshots.

## Code map

```text
src/
  App.jsx                         Small root coordinator
  data/
    samplePortfolios.js           Four complete, reusable fictional personas
    themesAndBackgrounds.js       Backgrounds, template options, accent palettes
    journeySteps.js               Shared step keys and labels
  hooks/
    usePortfolioApp.js            Journey state, publishing, localStorage sync
    useAiRewrite.js               Rewrite progress, feedback, and undo
    useScrollReveal.js            One observer for viewport-based reveals
  components/
    layout/
      Navbar.jsx
      JourneyStepper.jsx
      BackgroundSwitcher.jsx
      AppViewRouter.jsx
      PortfolioWorkspaceLayout.jsx
      WorkspaceBackground.jsx
      PortfolioCanvasArt.jsx
      SiteFooter.jsx
    home/
      HomePageView.jsx
      HeroSection.jsx
      InteractivePersonaPreview.jsx
      HowItWorksSection.jsx
      WhyPortfolioGenieSection.jsx
    source/
      SourceSelectionView.jsx
      ResumeUploadCard.jsx
      GithubConnectCard.jsx
      PrivacyGuaranteeBox.jsx
    analysis/
      AnalysisLoadingScreen.jsx
      AnalysisResultsView.jsx
      VisibilityTipsPanel.jsx
    editor/
      ContentEditorView.jsx        Owns the editor/preview split screen
      ContentEditorControls.jsx
      AiRewriteToolbar.jsx
      SectionVisibilityToggles.jsx
    publish/
      CustomizePublishView.jsx
      PostPublishSuccessView.jsx
      UnpublishedShareView.jsx     Useful share preview before explicit publishing
    portfolio/
      LivePortfolioRenderer.jsx   The single portfolio renderer
      LivePreviewPanel.jsx
      PortfolioPreviewModal.jsx
      ExamplesGalleryModal.jsx    Gallery view or optional modal
      HistoryDrawerOrView.jsx
      DeletePortfolioDialog.jsx
      SharedSnapshot.jsx
      PublicPortfolio.jsx         Existing cloud portfolio page controls
    shared/
      Icon.jsx
      ui.jsx
      Toast.jsx
  lib/portfolio/
    experience.js                 Mock imports, completeness, history, sharing
    demo.js                       Three mock rewrite styles
    text.js                       Shared cloning and slug helpers
    validation.js                 Allowlisting and URL/field validation
    navigation.js                 Safe, ungated navigation planning
    publication.js                Immediate publication without overlays or timer locks
```

The home page now explains the journey in three moves: upload/connect, generate/improve, and customize/share. UI components import preset data from `src/data/`; utility re-exports preserve compatibility without duplicating fixtures.

Existing Payload collections, account APIs, and cloud `/p/[slug]` pages are preserved. The new local-first journey does not require them or modify existing cloud records.

## Routes and checks

`/`, `/studio`, `/examples`, `/history`, and `/view` are static shells with client interactions. In-app views also have bookmarkable hash navigation. Existing `/example` and `/p/[slug]` retain their cached Payload lifecycle and write-invalidation hooks.

- Format: `pnpm format`
- TypeScript: `pnpm exec tsc --noEmit`
- Logic and architecture tests: `node --test tests/*.test.mjs`
- Managed production verification: `figma make verify-deploy`

The development server is platform-managed; do not start a second one.
