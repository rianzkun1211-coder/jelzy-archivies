# Jelzy Archivies

Landing page for Jelzy Archivies, an independent VTuber — a cozy little
cafe on the web with her profile, artwork, and links to YouTube, Discord,
and X.

Built with Next.js, React, Tailwind CSS, and Motion. Package manager: Bun.

## Editing content

All text, links, and image paths live in one place: `data/profile.ts`.
Edit that file to change the greeting, bio, socials, or artwork entries.

Images go in `public/images/`. Set `aboutBannerImage` or an artwork's
`image` field to a path like `/images/key-visual.webp` and the page swaps
the placeholder for the real picture automatically. WebP is preferred;
keep each file under roughly 300 KB. Crop behaviour is also set in
`data/profile.ts`: `aboutBannerImageFit` / `imageFit` choose `cover`
(crop to fill) or `contain` (show the whole image), and
`aboutBannerImagePosition` / `imagePosition` accept CSS positions
such as `center`, `top`, or `50% 30%`.

The contact email buttons and the commissions section stay hidden until
`email` and `commissions` in `data/profile.ts` are filled in.

## Running locally

```bash
bun install
bun dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploying

Deployed on Vercel. Set `NEXT_PUBLIC_SITE_URL` to the live URL so link
previews (Open Graph / Twitter cards) resolve correctly.
