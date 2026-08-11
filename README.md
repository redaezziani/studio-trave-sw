# Trave SW — Studio

Sanity Studio (content editing environment) for the [Trave SW](https://github.com/redaezziani/nextjs-trave-sw)
travel agency website. This is where tours, fleet vehicles, bookings, reviews, site users, and
static-page content are managed.

`projectId: tkxy0xnj`, `dataset: production` — shared with the Next.js frontend, which reads this
content via GROQ queries and writes booking/review/signup data back into it.

## Content model

Defined in `schemaTypes/`:

- **Documents** — `tour`, `bookingRequest`, `siteUser` (also the frontend's user/auth table —
  stores hashed passwords and role), `review`
- **Singleton pages** — `aboutPage`, `faqPage`, `transfersPage`, `photoSessionPage`,
  `designTourPage`, `privacyPage`
- **Collections** — `fleetVehicle`
- **Reusable objects** — `pricingTier`, `timelineStop`, `practicalInfo`

Changing a field/type here can silently break the frontend's GROQ queries and Zod schemas — see
`../nextjs-trave-sw/src/sanity/queries.ts` when renaming or removing fields.

## Getting started

```bash
npm install
npm run dev
```

Opens the Studio at [http://localhost:3333](http://localhost:3333).

### Scripts

```bash
npm run dev             # run Studio locally
npm run build            # build Studio for deployment
npm run deploy           # deploy to Sanity's hosted Studio
npm run deploy-graphql   # deploy the GraphQL API
npm run start            # run a built Studio
```

## Learn more

- [Sanity docs — getting started](https://www.sanity.io/docs/introduction/getting-started)
- [Extending the Studio](https://www.sanity.io/docs/content-studio/extending)
