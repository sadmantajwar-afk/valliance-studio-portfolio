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
3. Keep the USD ($) and UK GBP (£) pricing toggle. BDT (৳) pricing is shown only to visitors detected in Bangladesh (timezone `Asia/Dhaka` or Bangla language) — never offer it to other visitors. BDT prices are `[PLACEHOLDER EST.]` until the owner confirms them.
4. Contact form submissions (FormSubmit) go to `sadmantajwar@gmail.com` (`STUDIO_CONFIG.formInbox`). The public address shown on the site is `contact@valliancestudio.com` (`STUDIO_CONFIG.contactEmail`), which Cloudflare Email Routing forwards to that Gmail.
5. Never invent testimonials, client names, results, statistics, phone numbers, or booking URLs — use clear `[PLACEHOLDER]` markers for anything not provided.
