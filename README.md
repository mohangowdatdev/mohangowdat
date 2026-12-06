# mohangowdat.com

The site of Mohan Gowda T: the data and context layer enterprise AI runs on.

Static HTML built with [Astro](https://astro.build), served from Cloudflare Workers static assets, with one small Worker endpoint (newsletter sign-up, D1). No client framework and no tracking.

```bash
npm install
npm run dev       # http://localhost:4321
npm run preview   # build + wrangler dev with the API and a local D1, http://127.0.0.1:8787
npm run check     # type checks
npm test
```

Content lives in `src/data/` (typed data) and `src/content/notes/` (essays). Every external figure is registered once in `src/data/sources.ts` with its publisher and date.

For language models: [/llms.txt](https://mohangowdat.com/llms.txt).
