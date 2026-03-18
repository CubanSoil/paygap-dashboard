# CLAUDE.md

We are building the pages described in @SPEC.MD. Read this file for general task related to the wedding page.

Keep your replies extremely concise and focus on conveying key information. 

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

UK Gender Pay Gap Dashboard — a Next.js app that fetches CSV data from the UK government's gender pay gap service, filters/aggregates it server-side, and displays metrics and charts client-side.

## Commands

```bash
npm run dev      # Dev server on localhost:3000
npm run build    # Production build
npm start        # Production server
npm run lint     # ESLint
```

No test framework is configured yet (empty `tests/unit-tests/` directory exists).

## Tech Stack

- **Next.js 16** (App Router) with React 19
- **Tailwind CSS v4** via `@tailwindcss/postcss`
- **Chart.js** + react-chartjs-2 for bar charts
- **PapaParse** for CSV parsing
- **Edge runtime** on the API route
- Path alias: `@/*` maps to project root

## Architecture

### Data Flow

1. `app/page.jsx` (client) renders `Dashboard.jsx`
2. `Dashboard` calls `GET /api/reports?employer=X&postcode=Y&size=Z&year=2025`
3. `app/api/reports/route.js` fetches CSV from `gender-pay-gap.service.gov.uk`, parses with PapaParse, filters, aggregates, returns `{ rows, aggregated }`
4. Dashboard renders Cards, SummaryCard, PayGapChart, and a data table

### CSV Caching

CSV data is cached in `globalThis.__GPG_CSV_CACHE[year]` to avoid re-fetching per year (2020–2025).

### API Route — `/api/reports`

Query params: `employer`, `postcode`, `size` (all optional, case-insensitive partial match except size which is exact), `year` (default "2025"). Returns filtered rows and aggregated averages (mean/median hourly gap, bonus percentages).

### Components

- **Dashboard.jsx** — state orchestrator; manages `rows` and `aggregated` state, passes filters callback
- **Filters.jsx** — form with employer, postcode, size dropdown, year dropdown; sticky at top
- **PayGapChart.jsx** — bar chart of first 12 rows (mean vs median pay gap)
- **Card.jsx / SummaryCard.jsx** — metric display cards with staggered fade-in animations
- **Sidebar.jsx** — minimal left sidebar, hidden on mobile

### Styling

Tailwind utility classes for layout + CSS Modules (`.module.css`) for component-scoped styles and fade-in animations. Mobile-first responsive design.

### File Conventions

Mixed `.jsx` and `.js` extensions. Components use `"use client"` directive. No TypeScript in components despite `tsconfig.json` being present.
