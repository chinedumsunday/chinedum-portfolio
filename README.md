# chinedumsunday.com

Personal portfolio — data engineering.

Static site, no build step. Open `index.html` in a browser or serve the folder.

```
python3 -m http.server 8000
```

## Files

- `index.html` — the site
- `support.js` — runtime for the component format the page is authored in
- `image-slot.js` — image placeholder element (portrait)
- `og-image.png` — 1200×630 link-preview image (Open Graph / X)
- `uploads/` — CV PDF
- `netlify/functions/ask.js` — the "Ask about me" assistant (`POST /api/ask`)
- `knowledge/about.md` — the only facts the assistant may use; edit this to change its answers
- `scripts/test-ask.sh` — checks the assistant against `netlify dev`

## Deploy

Netlify, deploying from `main` (redirects and function settings in `netlify.toml`).

The assistant needs `ANTHROPIC_API_KEY` set in Netlify (Site configuration →
Environment variables). It is never committed. Limits are kept in Netlify Blobs:
3 questions per visitor (hashed IP) per 24 hours, 150 a day in total.

Local run: `npm install`, put the key in `.env` (git-ignored), then `netlify dev`.
`ASK_FAKE_MODEL=1 netlify dev` skips the API, for testing the limits and the UI.
