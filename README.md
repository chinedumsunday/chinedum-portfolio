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
- `og-image.png` — 1200×630 link-preview image (Open Graph / X), rendered from `og/card.html` (command at the top of that file)
- `images/work/` — evidence images for the selected projects (see below)
- `mockups/datatel-dag.html` — source of the labelled DataTel DAG mockup (structure from the repo, no run results); replace it with a real Airflow screenshot when you have one
- `uploads/` — CV PDF
- `netlify/functions/ask.js` — the "Ask about me" assistant (`POST /api/ask`)
- `knowledge/about.md` — the only facts the assistant may use; edit this to change its answers
- `scripts/test-ask.sh` — checks the assistant against `netlify dev`

## Contact email

Defined once, in `index.html`: `<meta name="contact-email" content="…">`. The
contact link, the chat widget and the assistant (which reads `index.html` and
fills `{{CONTACT_EMAIL}}` in `knowledge/about.md`) all use it.

## Project images

Each selected project can show up to two captioned images, which open full size.
Each image is two WebP files in `images/work/`: `<name>-1120.webp` (1120 px wide,
shown on the page) and `<name>.webp` (up to 2000 px wide, opened full size).

```
cwebp -q 80 -resize 1120 0 source.png -o images/work/<name>-1120.webp
cwebp -q 82 -resize 2000 0 source.png -o images/work/<name>.webp
```

To add one, copy a `<figure data-evidence="1">` block from the newsdesk card
into the project's `fig-grid` row (DataTel has none yet: add a
`<div class="fig-grid" style="grid-column:1/-1;gap:24px 40px">` row before its
closing `</article>`). Set `width`/`height` to the file's real size and write a
caption that says what the image proves. If an image file is missing, its figure
hides itself. Never use a screenshot showing tokens, chat IDs, emails or other
private data.

## Deploy

Netlify, deploying from `main` (redirects and function settings in `netlify.toml`).

The assistant needs `ANTHROPIC_API_KEY` set in Netlify (Site configuration →
Environment variables). It is never committed. Limits are kept in Netlify Blobs:
3 questions per visitor (hashed IP) per 24 hours, 150 a day in total.

Local run: `npm install`, put the key in `.env` (git-ignored), then `netlify dev`.
`ASK_FAKE_MODEL=1 netlify dev` skips the API, for testing the limits and the UI.
