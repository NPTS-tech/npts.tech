# NPTS Tech - Agent Instructions

This document outlines the essential conventions, commands, and patterns to help AI agents work effectively in this repository.

## 🛠 Tech Stack

- **Framework**: [Nuxt 3](https://nuxt.com/)
- **Package Manager**: `pnpm`
- **Language**: TypeScript (`<script setup lang="ts">`)
- **Templates**: HTML (`<template>`)
- **Styling**: Tailwind CSS
- **UI Library**: Nuxt UI (`@nuxt/ui`)
- **Content Management**: Nuxt Content v2 (`@nuxt/content`)

## 🚀 Key Commands

- **Install Dependencies**: `pnpm i`
- **Start Development Server**: `pnpm run dev`
- **Build Application**: `pnpm run build`
- **Generate Static HTML (Production)**: `pnpm run generate`
- **Preview Production Build**: `pnpm run preview`

## 📁 Code Organization

- `/pages`: Contains the main application routes.
- `/components`: Vue components. Note that the `Content.vue` component uses Nuxt UI and Tailwind Typography (`prose`).
- `/content`: Markdown files (`.md`) used by the Nuxt Content module (e.g., `story.md`, `contact.md`, `programs.md`).
- `/public/img`: Static assets like logos and hero images.
- `/assets`: Global CSS (like `main.css`).
- `/pages/documents`: `/documents` and `/documents/<category>` list the PDFs published from the `generators/` workspace. Document metadata is read at build time through `virtual:documents` (`scripts/generator-documents.mjs`) and `virtual:fact-sheets` (`scripts/fact-sheets.mjs`). `pnpm run build:docs` builds the PDFs into `.output/public/documents/files/`.
- `/utils/documents.ts`: the four document categories (Info Sheets, Program Sheets, Annual Reports, Budget Requests). The nav, footer, and `/documents` pages are built from it. A new generator needs an entry here before its documents appear; build-time prerendering finds the category pages through the footer links.
- `/components/SheetRows.vue`: skim-and-PDF rows generated from `generators/fact-sheet/data/*.yml` through the `virtual:fact-sheets` Vite plugin in `nuxt.config.ts` and `scripts/fact-sheets.mjs`. These rows render in `/documents` and `/documents/<category>`; Program Sheets also render as sections on `/programs`. Published sheets are statically generated; sheets with `sheet.draft: true` are visible in dev only and excluded from the production bundle.

## ✍️ Code Patterns & Conventions

### 1. Vue Templates (HTML)
All Vue components utilize standard HTML for their templates (`<template>`).
- Use standard HTML classes and IDs.
- Apply Tailwind utility classes using the standard HTML `class=""` attribute.

### 2. Styling & Theming
- **Tailwind CSS** is fully integrated.
- The project defaults to **Dark Mode** (`colorMode: { preference: 'dark' }` in `nuxt.config.ts`). Ensure UI elements look good on dark backgrounds.
- Markdown content uses the Tailwind Typography plugin (e.g., `.prose.prose-invert`).

### 3. UI Components
- The project heavily relies on **Nuxt UI**.
- Use Nuxt UI components where possible (e.g., `UCard`, `UButton`, `UHorizontalNavigation`, `UPopover`, `UVerticalNavigation`).

### 4. Headings and Shared Layout Components
- Heading levels are fixed by component role: `PageHero` owns the route `h1`; `SectionHeading` owns `h2`; cards, rows, and team members own `h3`.
- Never add `headingLevel`, `heading-level`, or `as` props to choose a heading tag. Do not use `<component :is>` for headings.
- Use `EyebrowLabel` for decorative labels; it is never a heading.
- Use `PageShell`, `PageHero`, `PageSection`, `SectionHeading`, `ActionLink`, `ActionButton`, `FeatureGrid`/`FeatureCard`, `FormField`, and `DownloadLink` instead of repeating layout/CTA/form markup in pages.

### 5. Content Integration
- Nuxt Content is used to render markdown files from the `content/` directory.

## 🚢 Deployment & CI/CD

- The application is deployed statically to **GitHub Pages**.
- A GitHub Actions workflow (`.github/workflows/pages.yml`) runs on pushes to the `master` branch.
- It uses `pnpm run generate` to export static HTML to the `.output/public` directory, which is then deployed.
