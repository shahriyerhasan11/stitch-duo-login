## Plan

### 1. Header & widget sizing
- `DashboardHeader.tsx`: bump brand from `text-xl` to `text-2xl sm:text-3xl`, add a small bullet/leaf glyph for presence.
- `WidgetCard.tsx`: shrink tile — reduce inner icon box from `h-14 w-14` to `h-10 w-10`, icon `h-7 w-7` → `h-5 w-5`, tighten padding so the square tile is visually smaller (cap with `max-w-[140px] mx-auto`). Grid columns stay the same on `dashboard.index.tsx`, `question-bank`, `weekly-competition`.

### 2. Remove Result widget
- Delete the `Result` `<WidgetCard>` block from `dashboard.weekly-competition.tsx`. Remaining tiles: Exam, Archive, Leaderboard.

### 3. New MCQ feature (modular)
New folder `src/lib/mcq/` for data + types so REST swap-in is trivial later:
- `types.ts` — `Subtopic`, `MCQQuestion { id, subtopic, question:{en,bn}, options:{en:string[], bn:string[]}, correctIndex }`.
- `mcqService.ts` — `getSubtopics()`, `getQuestions(subtopic|"all")`. Returns mock data now; later swapped for `createServerFn` calls.
- `mockQuestions.ts` — seed bilingual questions across 3–4 subtopics.

New components `src/components/mcq/`:
- `SubtopicDropdown.tsx` — native-styled `<select>` (or shadcn Select) listing "All" + subtopics, bilingual labels.
- `CountdownTimer.tsx` — accepts `seconds`, displays `mm:ss`, fires `onExpire`. Uses `useEffect` interval, cleanup on unmount.
- `McqQuestionCard.tsx` — renders the question text and 4 options stacked vertically (full-width buttons), highlights selection, uses current language from `useLanguage()`.
- `McqExamRunner.tsx` — orchestrator: holds index, answers, timer, Prev/Next/Submit, end-of-exam summary.

New routes:
- `src/routes/dashboard.mcq.tsx` — MCQ **home**: page heading, `LanguageToggle` reminder (already in header so just note it), `SubtopicDropdown`, `CountdownTimer` preview showing total duration, "Start Exam" button that navigates to `/dashboard/mcq/exam?subtopic=...&duration=...`.
- `src/routes/dashboard.mcq.exam.tsx` — uses `validateSearch` for `subtopic` and `duration`; loads filtered questions via `mcqService`; renders `McqExamRunner` with active `CountdownTimer`; auto-submits on expire.

### 4. Wire Exam + Tailored Exam → MCQ
- `dashboard.weekly-competition.tsx`: give the **Exam** `WidgetCard` `to="/dashboard/mcq"`.
- `dashboard.tailored-exam.tsx`: convert the 4 module cards into clickable `WidgetCard`s (or wrap existing `<article>` in `<Link>`) each routing to `/dashboard/mcq?subtopic=<slug>`; the MCQ home pre-selects that subtopic in the dropdown (read from search params).

### 5. Language behavior
- MCQ components read `useLanguage()` and render `question[lang]` / `options[lang][i]`. Toggling the existing header `LanguageToggle` instantly swaps text — no separate toggle needed (already global). Will note in UI: "Use the EN/বাং toggle in the header to switch language."

### 6. Routing registration
- Add new files; rely on TanStack Router Vite plugin to regenerate `routeTree.gen.ts` automatically (no manual edit). If the project's `routeTree.gen.ts` is hand-maintained here, append the two new routes.

### Files touched
- edit: `src/components/dashboard/DashboardHeader.tsx`, `src/components/dashboard/WidgetCard.tsx`, `src/routes/dashboard.weekly-competition.tsx`, `src/routes/dashboard.tailored-exam.tsx`
- create: `src/lib/mcq/types.ts`, `src/lib/mcq/mcqService.ts`, `src/lib/mcq/mockQuestions.ts`, `src/components/mcq/SubtopicDropdown.tsx`, `src/components/mcq/CountdownTimer.tsx`, `src/components/mcq/McqQuestionCard.tsx`, `src/components/mcq/McqExamRunner.tsx`, `src/routes/dashboard.mcq.tsx`, `src/routes/dashboard.mcq.exam.tsx`

### Open assumption
Default exam duration: **10 minutes**. Tell me if you want a different default or a per-subtopic duration.
