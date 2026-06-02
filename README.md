# AB² Lawncare & Landscape

Marketing website for **AB² Lawncare & Landscape**, a faith-driven lawn care and landscaping company in Wichita Falls, TX, owned by twin brothers Anthony and Andrei Basilio.

**Live:** https://ab2-lawncare.vercel.app

## Stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack)
- React 19, TypeScript
- Tailwind CSS 4
- Deployed on [Vercel](https://vercel.com)

## Local development

```bash
npm install
npm run dev      # start the dev server at http://localhost:3000
npm run build    # production build
npm run lint     # eslint
```

## Structure

- `app/` — layout, page, global styles, and generated favicons
- `components/` — all UI sections (header, hero, services, work, reviews, contact, footer, splash, and more)
- `lib/content.ts` — single source of truth for business facts, services, reviews, gallery, and videos
- `public/` — brand assets, work photos, owner photos, and videos

## Notes

- Site copy and data live in `lib/content.ts`. Most content edits happen there.
- The estimate form is currently UI-only (validates and shows a success state) and does not send email yet. Wire it to an email service or form handler before launch.
- Any future keys (form delivery, analytics) belong in Vercel project environment variables, not in this repo.

## Deployment

Connected to Vercel. Pushes to `main` deploy to production automatically; other branches get preview deployments.
