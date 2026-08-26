# suparship.io

Static landing page for [suparship](https://github.com/suparcloud/suparship),
served via GitHub Pages.

## Structure

- `index.html` + `style.css` — the whole site (no build step, no framework)
- `assets/` — brand logo/wordmark/favicons (derived from the brand delivery;
  the source of truth for these assets is `suparship/ui/public/`)
- `CNAME` — custom domain (`suparship.io`)
- `.nojekyll` — serve files as-is (no Jekyll processing)

## Deploy

1. Push this repository to GitHub (e.g. `suparcloud/suparship.io`).
2. Repo → Settings → Pages → Source: **Deploy from a branch**, branch
   `main`, folder `/ (root)`.
3. Point DNS for `suparship.io` at GitHub Pages (apex `A` records
   185.199.108.153 / .109. / .110. / .111. and a `www` CNAME to
   `suparcloud.github.io`), then enable **Enforce HTTPS** once the
   certificate is issued.

## Local preview

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

