# Keet Support Docs

Static documentation site for [Keet](https://keet.io), built with [Fumadocs](https://fumadocs.dev).

## Setup

`@tetherto/docs-seo-*` packages are published to GitHub Packages. The repo includes `.npmrc` scoped to `@tetherto`; set a token before installing:

```bash
cp .env.example .env
# Add a GitHub classic PAT with read:packages to GITHUB_TOKEN in .env, then:
export $(grep -v '^#' .env | xargs)   # or: source .env if your shell supports it
npm install
npm run postinstall
```

If you cannot use GitHub Packages locally, copy `node_modules` from a working [pear-docs](https://github.com/tetherto/pear-apps-docs-migration) checkout instead of running `npm install`.

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm run serve
```

Static export is written to `out/`.

### Analytics

Pages load Google Tag Manager (via `@next/third-parties`) only when served from `support.keet.io` (hostname checked in the browser; container ID hardcoded in `src/components/google-tag-manager.tsx`). Localhost, `npm run dev` and PR previews do not load it. Consent Mode v2 starts as denied; the container (for example a consent-banner tag) is responsible for granting it. GA4 and any other tags are configured in the container, not in this repo.

## Scripts

| Script | Description |
|--------|-------------|
| `check:internal-links` | Validate internal links in `content/*.mdx` |
| `build:og` | Generate Open Graph images |

## License

Code in this repository is licensed under the [Apache License 2.0](LICENSE). The
documentation content (Markdown/MDX under `content/` and images under `public/`)
is covered by the same license unless noted otherwise.

Third-party material is attributed in [NOTICE](NOTICE) — notably Font Awesome
icons (CC BY 4.0) and the Poppins font (SIL OFL 1.1).

"Keet" and the Keet logo are trademarks of their respective owners; this license
does not grant any right to use them.

See [CONTRIBUTING](CONTRIBUTING.md) for how to propose changes.
