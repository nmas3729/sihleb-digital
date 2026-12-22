# SihleB Digital Studio

The SihleB Digital Studio website is a Next.js App Router application. Published portfolio and supporting-page content is stored locally in `lib/site-content.ts`; images are served from `public/`.

The site does not require a hosted CMS or a platform-specific runtime. Insights and testimonial lists are empty until approved content is added.

## Requirements

- Node.js compatible with the installed Next.js version.
- pnpm (the package manager declared in `package.json`).

## Local development

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Checks and production

```bash
pnpm exec tsc --noEmit
pnpm build
pnpm start
```

`NEXT_PUBLIC_SITE_URL` optionally sets the canonical site origin. It defaults to `https://sihleb.co.za`.

## Local content

- Portfolio project details and current supporting-page copy are in `lib/site-content.ts`.
- Portfolio screenshots and brand files are local assets under `public/`.
- No article bodies or testimonial quotes were present in the local repository during migration; none have been fabricated.
