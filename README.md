# suparship.io

Static [Suparship homepage](https://suparship.io/) for the 0.2 preview.
GitHub Pages serves the repository root on `main`. Preview changes on
`develop`, then fast-forward `main` to publish. Keep `CNAME` and `.nojekyll`.

## Local preview

Run `python3 -m http.server 8000 --bind 127.0.0.1`, then open
[localhost:8000](http://localhost:8000). No build step is required.

Check all five tour chapters, full-size images, keyboard navigation and both
quickstart modes on narrow and wide screens. The local staging and UI links
require running the corresponding commands on the visitor's machine.

## Content and assets

- Verify release status against [GitHub releases](https://github.com/suparcloud/suparship/releases)
  and [the candidate inventory](https://github.com/suparcloud/suparship/blob/develop/docs/release-0.2.md).
- `assets/workspace/` contains 12 captures from a local four-service Shipnotes
  deployment and three sample form screens (`config`, `values`, `review`).
  To refresh the cluster screens, run `task demo:shipnotes` on a fresh setup,
  create a demo preview and post a note. Wait for its word count and healthy
  staging verification. Keep credentials masked and stop at promotion review.
  Check every image at full size before publishing.
- `assets/platform.svg` illustrates the GitOps workflow. The brand assets
  come from the Suparship repository's `ui/public/` folder.
- [Devicon](https://github.com/devicons/devicon) integration icons and
  [Fontsource](https://fontsource.org/) Latin variable fonts are served locally.
  License files are included in `assets/icons/` and `assets/fonts/`.
- `assets/social.png` is a 1200 × 630 capture of the homepage hero.
