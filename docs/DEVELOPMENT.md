# TCS Study: development guide

For the maintainer. Students: see the [README](../README.md).

The app is a Next.js site on Vercel (`tcs.therencho.com`). Exercises live as YAML in `content/`,
are validated at build time, and are checked in the browser by the same code. Progress is stored on the
device and, for signed-in users, synced to Neon. Sign-in is Clerk's hosted Account Portal.

## Develop

```bash
npm install
npm run dev        # runs the content pipeline, then next dev
npm run build      # content pipeline + production build
npm run content    # only validate content
```

## Content

Items are YAML files under `content/`, validated by `scripts/build-content.ts`:

1. each item is parsed against its block schema (`src/lib/items.ts`, zod),
2. structural checks run (gaps match answers, chips exist, buckets exist, exactly one correct reason, …),
3. the answer key is run through the same checker the browser uses (`src/lib/check.ts`).

Any failure stops the build, so a broken item never deploys. The output is `src/generated/content.json`
(generated, not committed).

### Block types (Phase 1 engine)

| Block | YAML `block` | What you do |
| --- | --- | --- |
| Fill the blanks | `cloze` | Type into gaps; normalised match against accepted answers |
| Place the symbols | `chip-cloze` | Tap symbol chips into gaps (chips are consumed) |
| Match | `match` | Pair left with right; optional extra distractors |
| Put in order | `order` | Build a proof from steps; distractors; optional partial order via `before` |
| Sort | `buckets` | Put each item into a category |
| Fill the table | `grid` | Dropdown or typed cells; `normalize: set` for set notation |
| True or false, and why | `tf` | Verdict + exactly one correct justification |

### Example item

```yaml
- id: B1-tf-card-eps          # <module>-<slug>, stable forever (progress is keyed by it)
  module: B1
  phase: 1
  block: tf
  refs: ["Def 1.3"]           # slide numbering, as in the official exam list
  exam_seen: ["Mar26-1c"]     # optional
  difficulty: 1
  prompt: True or false? Then pick the justification.
  statement: "|{ε}| = 0"
  answer: false
  reasons:
    - { text: "{ε} has exactly one element, the empty word, so |{ε}| = 1.", correct: true }
    - { text: "ε has length 0, so the set {ε} is empty." }
  explain: |
    Don't confuse the length of a word with the size of a set.
```

Authoring rules: own words only, cite the slide number; exercises based on past exam questions are
rewritten with changed languages, numbers and instances.

## Materials (past and sample papers)

1. Put the PDF in `public/materials/` (file name: letters, digits, `.`, `_`, `-`; ends in `.pdf`).
2. Add an entry to `content/materials.yaml`:

```yaml
- id: sose-2024-exam              # lowercase, digits, dashes; never change it later
  title: Exam, summer semester 2024
  kind: past-paper                # past-paper | sample-paper | other
  term: SoSe 2024                 # optional
  file: materials/sose-2024-exam.pdf
  solutions: materials/sose-2024-solutions.pdf   # optional
  note: Questions only.           # optional, one line
```

3. Push. The build fails if a listed file is missing, and shows file sizes on the page.

Everything in `public/` is public: anyone can download it from the site, and it is visible in the public
GitHub repository. Only add papers that may be shared, and never a personal or graded exam script.

## Stack

Next.js (App Router) · TypeScript · React · Tailwind CSS · KaTeX · IndexedDB (idb-keyval) · Vercel ·
Neon (Postgres) · Clerk · installable PWA with a service worker (`public/sw.js`).

## Accounts, sync and reports (optional)

The app runs fully without these. Each part switches on when its environment variables exist:

| Variable | Switches on | Where to get it |
| --- | --- | --- |
| `DATABASE_URL` | Mistake reports, sync storage, answer statistics | Vercel → Storage → Neon (sets it automatically) |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY` | Sign-in and automatic sync | Vercel → Marketplace → Clerk, or the Clerk dashboard |

- The schema (`db/schema.sql`) is applied automatically before every build when `DATABASE_URL` is set.
- Sync is local-first: answers are saved on the device, queued, and sent to `/api/sync` after each answer,
  on app start, when the device comes back online and when the app returns to the foreground.
  For each item the most recent answer wins.
- Useful queries in the Neon console:
  - open reports: `SELECT * FROM reports WHERE status = 'open' ORDER BY created_at DESC;`
  - hardest items: `SELECT * FROM item_stats WHERE attempts >= 5 ORDER BY wrong_rate DESC;`

## License

MIT
