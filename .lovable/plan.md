# Rebuild dashboard + weekly exam from the HTML prototypes

## Scope

- **Login page**: untouched.
- **Replace** the current dashboard, MCQ flow, and all related widget pages with the exact UI from `bangoma front page claude demo.html` and `weekly-exam claude demo.html`.
- Match every colour token, font, animation, spacing, mock data array, and interaction (theme toggle, login pill toggle, widget scroll dots, infinite feed scroll, timer, low-time warning, answer filters, subject filters, explanation drawer with "Save to flashcards", marksheet gold/red rows, time breakdown bars, rank banner).
- Use Lora + Inter from Google Fonts and Tabler Icons via CDN, as in the prototypes.

## One important deviation — needs your OK

You asked for **React Router** and a **`src/pages/`** folder. This project is built on **TanStack Start**, where the router is TanStack Router and `src/pages/` is explicitly disallowed (the build will fail). Swapping in `react-router-dom` would require ripping out the existing router shell, login route, SSR entry, and route-tree generator — a much larger rewrite than the UI work you actually asked for.

**My proposal:** keep TanStack Router (it's file-based and behaves like RR for your purposes), match the URLs you specified exactly, and keep the *spiritual* folder layout you requested. The only differences from your spec:

- Pages live in `src/routes/` (TanStack file-based routing) instead of `src/pages/`. Filenames map 1:1:
  - `src/routes/index.tsx` → `/` (Home)
  - `src/routes/weekly-exam.tsx` → `/weekly-exam` (Hub)
  - `src/routes/weekly-exam.ongoing.tsx` → `/weekly-exam/ongoing`
  - `src/routes/weekly-exam.result.tsx` → `/weekly-exam/result`
  - `src/routes/weekly-exam.review.tsx` → `/weekly-exam/review`
- Navigation uses TanStack's `<Link to="...">` / `useNavigate()` (same ergonomics as RR).
- Login stays at `/login` (unchanged).

Everything else in your structure spec is built as-is.

If you'd rather I do the full React Router migration anyway, say so and I'll plan that as a separate step — it's doable, just larger.

## Folder layout I'll create

```
src/
  routes/                    (TanStack pages — see mapping above)
  components/
    feed/       PostCard.tsx  NewsCard.tsx  CommentsPreview.tsx
    exam/       QuestionCard.tsx  OptionButton.tsx  TimerBar.tsx
    review/     ReviewCard.tsx  ExplanationDrawer.tsx
    result/     Marksheet.tsx  RankBanner.tsx  TimeBreakdown.tsx
    widgets/    WidgetCarousel.tsx  WidgetCard.tsx
    shared/     BottomNav.tsx  TopBar.tsx  LoginPill.tsx  ThemeToggle.tsx
  hooks/        useExamTimer.ts  useInfiniteScroll.ts  useExamState.ts
  api/          client.ts  feed.ts  exam.ts  result.ts
  mocks/        feed.ts  questions.ts  subjects.ts
  styles/       tokens.css   (every CSS variable from both HTML files, light + dark)
  types/        index.ts
```

`tokens.css` will be imported once in `src/routes/__root.tsx`. The existing `src/styles.css` (shadcn/Tailwind tokens for the login page) stays so login keeps working.

Old files removed: `src/routes/dashboard*.tsx`, `src/components/dashboard/*`, `src/components/mcq/*`, `src/lib/mcq/*`. The old `LanguageProvider` / `ThemeProvider` are replaced by a smaller `ThemeContext` that toggles `document.body.classList.toggle('dark')` to match the prototype's `body.dark` selector.

## Env-driven API client

```
.env.development → VITE_API_URL=http://localhost:8000
.env.production  → VITE_API_URL=https://api.bangoma.com
```

`src/api/client.ts` exports a single `fetch` wrapper that prefixes `import.meta.env.VITE_API_URL`. `feed.ts` / `exam.ts` / `result.ts` expose typed functions but currently return mock data from `src/mocks/` (the wiring is in place so swapping to real endpoints later is a one-line change inside each function).

## Behaviour parity checklist

Home (`/`):
- Brand "বাংগমা Bangoma", login pill toggles between logged-in (YS / green dot) and logged-out (? / accent text).
- Theme toggle swaps moon/sun icon and toggles `body.dark`.
- 4-card horizontal widget carousel with scroll snap + active dot indicator. Cards: Weekly Exam, Tailored Exam, Dynamic Book, Flashcards. Weekly Exam navigates to `/weekly-exam`; others trigger an alert (placeholder, matches prototype).
- Infinite-scroll feed mixing community posts and news outlet cards, with "Fresh" / "Breaking" badges, like/comment/share/save actions, inline comments preview, spinner loader.
- Bottom nav (Home active, FAB in centre).

Weekly Exam Hub (`/weekly-exam`):
- 3 rows: Ongoing Exam → `/weekly-exam/ongoing`, Result → `/weekly-exam/result`, Archive → alert.

Ongoing Exam (`/weekly-exam/ongoing`):
- 30 MCQs across Bangla Literature / English Grammar / Bangladesh Affairs.
- 20-minute countdown, low-time red state under 60s, progress bar tied to answered count, Submit button → `/weekly-exam/result`.
- Subject tag chip on every card, vertically stacked options with letter circles.

Result (`/weekly-exam/result`):
- Rank banner (participants / position / total marks) computed from `useExamState`.
- Right / Wrong / Unanswered summary boxes.
- Marksheet table with gold row when subject is perfect, red row when below top 20%, legend underneath.
- Time-spent breakdown with three coloured bars.
- "View Exam" button → `/weekly-exam/review`.

Review (`/weekly-exam/review`):
- Answer filter pills (All / Right / Wrong / Unanswered) + horizontal subject filter pills.
- Cards show coloured options: green = correct pick, red = wrong pick, faint grey = correct answer you missed.
- Tap "Explanation" to slide the drawer open; "Save to flashcards" pill toggles to filled gold state.

## Verification

After the rewrite I'll build, then drive the preview with Playwright to screenshot Home, Hub, Ongoing (answering a few questions + low-timer state), Result, and Review (with a filter applied + drawer open) in both light and dark mode, and confirm no console errors.

## Files touched (high level)

- **Create** ~25 files under the structure above + `.env.development` / `.env.production` + `src/styles/tokens.css`.
- **Edit** `src/routes/__root.tsx` (import `tokens.css`, font + icon `<link>` tags in `head`, drop the old `LanguageProvider`).
- **Delete** `src/routes/dashboard*.tsx`, `src/components/dashboard/*`, `src/components/mcq/*`, `src/lib/mcq/*`, `src/lib/theme/ThemeContext.tsx`, `src/lib/i18n/*` (login no longer uses it — will re-check login imports first and inline any small string it needs).
- **Untouched:** `src/routes/login.tsx`, `src/components/auth/*`, `src/lib/auth/*`, `src/styles.css`.

Reply "go" to proceed, or tell me to do the full React Router migration instead.
