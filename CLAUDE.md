# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev             # start Studio locally (http://localhost:3333)
npm run build           # build Studio for deployment
npm run deploy          # deploy Studio to Sanity's hosted studio
npm run deploy-graphql  # deploy the GraphQL API
npm run start           # run a built Studio
```

Linting uses `@sanity/eslint-config-studio`; formatting via Prettier with project settings in `package.json` (`printWidth: 100`, `semi: false`, `singleQuote: true`, `bracketSpacing: false`). No test suite is configured.

## Architecture

Sanity Studio (content editing environment) for the `trave-sw` project — `projectId: tkxy0xnj`, `dataset: production` (see `sanity.config.ts` / `sanity.cli.ts`). This is the CMS backend for the Next.js frontend at `../nextjs-trave-sw`, which shares the same `projectId`/`dataset` and consumes these schemas via GROQ queries.

All content structure lives in `schemaTypes/`, registered centrally in `schemaTypes/index.ts`:

- **Documents** (`schemaTypes/documents/`) — `tour`, `bookingRequest`, `siteUser`, `review`: the core mutable content. `siteUser` doubles as the frontend's user/auth table (`hashedPassword` field, `role: 'user' | 'admin'`) — there is no separate application database, so schema changes here directly affect the Next.js app's auth logic (`../nextjs-trave-sw/src/app/actions/auth.ts`).
- **Singleton pages** (`aboutPageType`, `faqPageType`, `transfersPageType`, `photoSessionPageType`, `designTourPageType`, `privacyPageType`) — one document each, edited as static-page content and rendered by the frontend's marketing pages.
- **Collections** (`fleetVehicleType`) — repeatable, non-page content.
- **Objects** (`schemaTypes/objects/`) — `pricingTierType`, `timelineStopType`, `practicalInfoType`: reusable field groups embedded inside the document types above, not standalone documents.

When adding or renaming a field/type here, check `../nextjs-trave-sw/src/sanity/queries.ts` and the corresponding server actions — GROQ projections and Zod schemas there are not type-checked against this schema and will silently drift.

Plugins enabled: `structureTool` (default desk UI) and `visionTool` (in-Studio GROQ query testing, useful for validating new queries before adding them to the frontend).
