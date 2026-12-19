# thecitytrail.com

The City Trail website, built with [Astro](https://astro.build) as a plain static site and hosted on Vercel.

## Pages

| URL | File |
|---|---|
| `/` | `src/pages/index.astro` |
| `/guidebooks/hong-kong/` | `src/pages/guidebooks/hong-kong.astro` |
| `/guidebooks/the-hague/` | `src/pages/guidebooks/the-hague.astro` |
| `/guidebooks/sudan/` | `src/pages/guidebooks/sudan.astro` |
| `/app/` | `src/pages/app.astro` |
| `/our-story/` | `src/pages/our-story.astro` |
| `/privacy/` | `src/pages/privacy.astro` |

The header, footer and page `<head>` (title, description, social preview) are shared: `src/components/` and `src/layouts/Base.astro`. Images live in `public/images/`.

## Not connected yet

- **Buy buttons** and **app sign-up forms** are placeholders (they say "Coming soon" when clicked) until the shop and email service are chosen.
- **Search engines are kept out** while this is a preview. On launch day: set `INDEXABLE = true` in `src/site.js` and replace `public/robots.txt` as described inside it.
- **Redirects** from the old WordPress addresses still need adding (in a `vercel.json`) before the domain is switched.
- Placeholders still to fill: Hague page count and ISBN, privacy notice details.

## Working on it locally

```
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

Vercel settings: framework preset **Astro**, build command `npm run build`, output directory `dist`.
