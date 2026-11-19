# Besat landing

Next.js 16 / React 19 landing page. Static content stays in Server Components;
only the header drawer and branch map require client-side state.

## Local development

```sh
npm ci
npm run dev
```

Set `NEXT_PUBLIC_SITE_URL` to the public deployment URL in production so
canonical URLs, Open Graph metadata, JSON-LD, sitemap, and robots.txt use the
correct origin. It defaults to `https://besat-r.com`.

## Checks

```sh
npm run lint -- --max-warnings=0
npm run typecheck
npm run build
```

With a production server running on port 3000:

```sh
npm run test:smoke
```

Set `SMOKE_ORIGIN` to test a different origin. Smoke checks cover the single
landing page, RTL markup, section anchors, referenced JS/CSS assets, public
images, and the Next.js image optimizer. They do not replace browser
interaction or screenshot comparisons.

## Project structure

```text
src/
├─ app/                         # Next.js routes and global metadata
├─ components/
│  ├─ common/                   # reusable header, navigation, links, media
│  ├─ sections/
│  │  ├─ home/                 # hero, systems, info sections, home navigation
│  │  ├─ systems/              # system introduction cards and previews
│  │  └─ branches/             # map, branch details, data and map assets
│  └─ seo/                     # structured-data helpers
├─ data/                        # shared application data
├─ lib/                         # site utilities
└─ types/                       # shared TypeScript contracts
```

## Docker

Requires Docker with the Compose plugin and BuildKit. From the project root:

```sh
npm run test:docker
```

This builds the checks stage (strict lint and TypeScript), the production
build, and the standalone runtime, then starts the server in a disposable
container and runs smoke checks. A failure exits nonzero.

```sh
docker compose up --build -d web
docker compose ps
docker compose logs web
docker compose down
```

The site is available at http://localhost:3000. The runtime runs as an unprivileged
user and contains standalone server dependencies, static files, and public
assets. Development dependencies and source are kept in build stages.

The page uses a system font stack to avoid a render-blocking third-party font
request. Large artwork and system previews are pre-optimized WebP assets. The
map's road geometry is served as a cacheable static asset and fetched only when
the map approaches the viewport. All public content is composed on the single
landing page; header links scroll to sections on that page.
