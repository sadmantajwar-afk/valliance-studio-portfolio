# Project Guide for Claude Code

## Overview
Project: **Valliance Studio** (`valliance-studio`)
Framework: React 19 + Vite + TypeScript + Tailwind CSS v4 (deployed on Cloudflare Workers)

## Development Commands
```bash
npm run dev      # Start development server
npm run build    # Build for production
npx tsc --noEmit # TypeScript check
```

## Key Architectural Rules
1. Maintain strict type-safety (`npx tsc --noEmit`) and keep dependencies lean.
2. Preserve the current dark/light Swiss-editorial visual style (`#08090B` dark bg, `#F5F3ED` light bg, `#E01A40` / `#F3264B` crimson, Archivo / Space Grotesk / Inter Tight / JetBrains Mono, `--theme-*` CSS variables).
3. Keep USD ($) and UK GBP (£) pricing toggle; do NOT add BDT pricing on this main page.
4. Target email for contact form submissions is `sadmantajwar@gmail.com`.
5. Never invent testimonials, client names, results, statistics, phone numbers, or booking URLs — use clear `[PLACEHOLDER]` markers for anything not provided.
