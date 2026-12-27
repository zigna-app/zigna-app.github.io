# Zigna Landing (`zigna-app.github.io`)

Static marketing and landing site for Zigna built with Jekyll and deployed to GitHub Pages.

- [App](https://www.zigna.app)
- [Landing](https://landing.zigna.app)

## Local Development

```bash
# Install Ruby dependencies (requires Ruby matching .ruby-version)
bundle install

# Serve locally with live reload
bundle exec jekyll serve
```

## Internationalization (i18n)

Translations are managed with `jekyll-multiple-languages-plugin` across three locales configured in `_config.yml`:

- `_i18n/en.yml` — English (default, served at `/`)
- `_i18n/es.yml` — Spanish (served at `/es/`)
- `_i18n/pt.yml` — Portuguese (served at `/pt/`)

Static assets (`assets`, `vendor`, icons, and `CNAME`) are excluded from localization.

## Contact Form

The contact form (`index.md`, `assets/js/main.js`) submits directly to Google Forms using `fetch(..., { mode: "no-cors" })`. Because Google Forms does not return CORS headers for cross-origin POST requests, the browser receives an opaque response and can only detect network-level failures.

## Deployment

Pushes to `main` trigger `.github/workflows/jekyll.yml`, which builds with `bundle exec jekyll build` and deploys the resulting `_site/` artifact to GitHub Pages.

Files excluded from the published site (such as `SECURITY.md`, `README.md`, and archived `slides/zigna-release.md`) are configured under `exclude:` in `_config.yml`.
