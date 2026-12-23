# NPTS Generators

One repository for NPTS document generators. Each generator is a pnpm workspace package at the repository root; rendering code that every generator needs lives once in `packages/pdf-kit`.

The repository is public. Everything it produces (annual reports, budget requests, fact sheets) is published on npts.tech, so the source YAML holds no confidential information, and publishing it creates no security exposure. `publish: false` keeps a PDF off the site, but its data file stays visible in the repository, so do not commit figures that must not be public yet.

## Layout

| Path | Purpose |
|---|---|
| `annual-report/` | Annual report generator (`@npts/annual-report`). |
| `budget-request/` | Budget request generator (`@npts/budget-request`). |
| `fact-sheet/` | Fact sheet generator (`@npts/fact-sheet`), one PDF per data file. |
| `packages/pdf-kit/` | Shared YAML loading, validation, font embedding, Playwright rendering, overflow checks, and CLI. |
| `scripts/build-site.mjs` | Builds every publishable PDF into an output directory (the website workflow uses `.output/public/documents/files`). |
| `facts.yml` | Every reach figure, price, rate, and case-study figure, referenced from data files as `{{key}}`. |
| `../.github/workflows/pages.yml` | Builds the Nuxt site, then runs `pnpm run build:docs` to add the PDFs to the Pages artifact. |

## Content workflow

Notion holds NPTS's internal operating concepts and decisions: programs, pricing, partner details. This workspace holds the published wording. Notion does not keep copies of the one-pagers; the YAML here feeds both the PDF handout and the website landing page.

Updates are made by hand, so a person reads every change before it is published:

1. Read the relevant Notion pages.
2. Edit the document's `data/*.yml`, or `facts.yml` for a figure used across documents.
3. Build locally (`pnpm --filter @npts/<generator> run build -- data/<file>.yml`) and read the PDF.
4. Push to `main`. The Pages workflow republishes every PDF, and npts.tech lists documents from the generator data at site-build time.

There is no automatic sync from Notion.

## Generator contract

Each generator owns its content and presentation:

- `data/*.yml` — content. Files named `*.example.yml` are samples and are never published by CI.
- `src/template.mjs` — exports `validate(data)` and renders HTML. HTML must contain `/*__FONTS__*/` and `/*__CSS__*/` placeholders.
- `src/config.mjs` — default-exports `defineGenerator(import.meta.url, {...})` with fonts, CSS path, validator, output documents, and page selectors.
- `src/generate.mjs` — thin CLI wrapper around `@npts/pdf-kit`'s `runCli`.
- `dist/` — generated PDFs and optional HTML. Ignored by git.

All generator stylesheets receive the shared `--term-*` tokens from `packages/pdf-kit/src/brand.css`; `pdf-kit` prepends them to each generator's CSS. Keep that token file aligned with `../tailwind-npts.js` and `../tailwind.config.js` instead of adding a local palette.

`documents(data)` returns one or more `{ name, title, year, html, publish }` entries. `name` is the local output basename. `title` (required when published) and `year` (optional) are used in the site document listing. `publish: false` builds locally but keeps the PDF off the site; drafts use it.

### Shared facts

Every reach figure, price, rate, and case-study figure lives once in `facts.yml`, and data files reference it as `{{key}}`, e.g. `"As of {{reach_as_of}}, NPTS hosts **{{reach_apps}} applications**"`. `pdf-kit` substitutes facts into every string of the data file before validation, so updating a fact and pushing republishes every PDF that uses it. A placeholder that is neither a fact nor a variable the generator fills itself (such as the budget request's `{{budget_total}}`) fails the build with its name. The budget request's line items stay in its own data file: they are that year's budget, and the generator totals them.

All generators share one CLI:

```bash
pnpm --filter @npts/<generator> run build -- [data.yml] [--out-dir dist] [--html]
```

`--out-dir` resolves relative to the generator package, and `--html` writes rendered HTML beside each PDF. Without a data path, `defaultData` in `src/config.mjs` chooses one.

Install dependencies once at the repository root:

```bash
pnpm install
pnpm --filter @npts/pdf-kit exec playwright install chromium
```

Playwright also accepts `PLAYWRIGHT_BROWSERS_PATH` or `CHROMIUM_EXECUTABLE` in environments with Chromium already installed.

## Adding a generator

1. Create `generators/<id>/` with a unique package name (`@npts/<id>`), `type: module`, a `build` script pointing at `node src/generate.mjs`, and `@npts/pdf-kit: workspace:*` plus any `@fontsource/*` packages it needs.
2. Add `data/`, `src/template.mjs`, `src/document.css`, and `src/config.mjs`.
3. Register fonts in `config.mjs` and return `{ name, title, year, html, publish }` outputs from `documents(data)`.
4. Add `src/generate.mjs` with `runCli(config)`.

No workspace or CI file edits are required: `pnpm-workspace.yaml` includes top-level packages, and `scripts/build-site.mjs` discovers any root-level directory with `package.json` and `src/config.mjs`.

## Publishing through the website

The website workflow at `../.github/workflows/pages.yml` builds the Nuxt site, then runs `pnpm run build:docs` from the `npts.tech` root. That command runs `scripts/build-site.mjs --out-dir .output/public/documents/files`.

For each generator, every `data/*.yml` except `*.example.yml` is built. Published output is copied to `.output/public/documents/files/<generator-id>/<data-file-stem>.pdf` and served at `https://npts.tech/documents/files/<generator-id>/<data-file-stem>.pdf`. A fact sheet with `sheet.draft: true` builds into its generator `dist/` but is skipped from the published site tree.

A data file may produce at most one published document; the build fails otherwise. It also fails when a published document has no `title`.

At site-build time, `scripts/generator-documents.mjs` reads each non-fact-sheet generator's data through `virtual:documents` to build the `/documents` listings, so the site does not fetch a runtime manifest. Fact sheets use `scripts/fact-sheets.mjs` through `virtual:fact-sheets`. npts.tech lists only the generators registered in its `utils/documents.ts`, so a new generator also needs an entry there.

### Program pages (future launch)

There are no per-program pages yet; Program Sheets appear as sections on `/programs` and Info Sheets as rows on `/documents/info-sheets`. When SaaS program pages launch, `SaaS Platform Products` is the program page (`/programs/saas-platform-products`) and `Community Center Platform` is a product page or section under it, not a sibling program page.
