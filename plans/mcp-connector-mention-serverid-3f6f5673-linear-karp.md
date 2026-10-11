# Plan: Naomi Nelson personal site + portfolio

## Context
Scaffold is empty (`src/App.tsx` renders an empty div, `src/index.css` is only the Tailwind import). Build a single-page personal site from the attached resume (Naomi Nelson, Product Manager, Philadelphia). Tone: crisp, professional, youthful, energetic, competent. Required extras: headshot section and a captcha-protected resume download.

## Design stance (from aesthetic-stance + create_make_theme)
- **Minimalist with data-dense accents**, true-white canvas, near-black ink, ONE electric accent (tangerine `#FF5A1F`) plus a pale tint of it for highlights. Hairline borders, generous whitespace, no gradients/shadows-on-gray cards.
- **Fonts** (Google `@import` at top of `src/index.css`): Bricolage Grotesque (display, energetic), DM Sans (body), JetBrains Mono (labels, dates, metrics, nav tags).
- Tokens as CSS vars in `src/index.css` (`--background, --foreground, --muted-foreground, --primary, --border, --radius`) exposed through Tailwind v4 `@theme inline`; no raw hex scattered in components. No unlayered universal reset.
- Micro-details: hover/focus states, `::selection` in accent, subtle scroll-reveal, hidden scrollbars, breakpoint at ~1000px.

## Content (real data from resume, no lorem)
- **Hero**: "Naomi Nelson — Product Manager who turns data into products people buy." 4+ yrs, Philadelphia PA. CTAs: Download resume, Email (hirenaomi@naynelson.com), LinkedIn, phone 215-378-2948.
- **Headshot section**: framed portrait slot beside hero. No photo was supplied, so ship a tasteful monogram "NN" placeholder in a bordered frame, with a clear `HEADSHOT_SRC` constant (and `/public/headshot.jpg` convention) so swapping in a real photo is one line; also a small client-side "upload preview" is NOT included (keep scope tight).
- **Impact stats strip** (mono labels): 10+ hrs/week saved by automation; 20+ product families shaped; 5 new product families led; 4+ years.
- **Experience** timeline: Global Furniture Group (Junior PM, Competitive Intelligence, Sep 2022–Present) with condensed bullets; Grim, Biehn, and Thatcher (Pre Law Office Assistant, May 2021–May 2022); New Britain Township (Intern, May 2017–Aug 2019).
- **Selected work / portfolio** cards derived from resume projects: Competitive pricing & features database + sales "cheat cards"; Agentic AI competitor-news scanner; Power BI sales performance dashboards; Voice of Customer / Voice of Partner surveys; Summer internship program. Each: problem, what she built, outcome, tool tags.
- **Skills**: grouped Methods / Languages / Programs / Python libraries as tag chips (filterable-free, simple).
- **Education**: UW–Madison, BS Economics (Math emphasis), CS minor, May 2021; coursework list.
- **Contact + resume** footer.

## Captcha-protected resume download
- No backend exists, so implement a self-contained client-side human check in a modal (`ResumeDownload` component): a randomized challenge (simple arithmetic + "I'm not a robot" checkbox gated by a short delay/ pointer-interaction check), new challenge on failure/refresh, accessible (focus trap via `<dialog>`, aria-live errors). On success, trigger download of `/Naomi-Nelson-Resume.pdf`.
- Copy the supplied PDF from `/tmp/attachments/...` to `public/Naomi-Nelson-Resume.pdf` (use `figma attachments get <id> --dest public/Naomi-Nelson-Resume.pdf`).
- Caveat to state in the summary: client-side captcha deters casual bots only; a real reCAPTCHA/Turnstile needs a site key + server verification (can be added later, e.g. via Supabase).

## Files
- `src/index.css` — font imports, tokens, base styles.
- `src/App.tsx` — page composition (keep default export).
- `src/components/` — `Nav.tsx`, `Hero.tsx` (with headshot), `Stats.tsx`, `Experience.tsx`, `Work.tsx`, `Skills.tsx`, `Education.tsx`, `Contact.tsx`, `ResumeDownload.tsx`; data in `src/data/resume.ts`.
- `public/Naomi-Nelson-Resume.pdf`.
- Sticky top nav with anchor links (single page, so no router needed).

## Verification
Preview in the already-running Vite server: check layout at desktop and <1000px, nav anchors, captcha pass/fail/regenerate, successful PDF download, keyboard focus and modal Escape-to-close. Run `pnpm build`-level typecheck only if errors appear.
