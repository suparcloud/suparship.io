# suparship.io

Static [Suparship homepage](https://suparship.io/) for the 0.2 preview.
GitHub Pages serves the repository root on `main`. Preview changes on
`develop`, then fast-forward `main` to publish. Keep `CNAME` and `.nojekyll`.

## Local preview

Run `python3 -m http.server 8000 --bind 127.0.0.1`, then open
[localhost:8000](http://localhost:8000). No build step is required.

Check the three tour views, full-size images, keyboard navigation and both
quickstart modes on narrow and wide screens. The local staging and UI links
require running the corresponding commands on the visitor's machine.

## Content and assets

- Verify release status against [GitHub releases](https://github.com/suparcloud/suparship/releases)
  and [the candidate inventory](https://github.com/suparcloud/suparship/blob/develop/docs/release-0.2.md).
- `assets/workspace/` contains captures of the 0.2 Add service UI with sample
  data. Use the same project, service and replica count across all views.
- `assets/platform.svg` illustrates the GitOps workflow. The brand assets
  come from the Suparship repository's `ui/public/` folder.
- [Devicon](https://github.com/devicons/devicon) integration icons and
  [Fontsource](https://fontsource.org/) Latin variable fonts are served locally.
  License files are included in `assets/icons/` and `assets/fonts/`.
- `assets/social.png` is a 1200 × 630 capture of the homepage hero.
