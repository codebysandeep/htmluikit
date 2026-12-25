# Contributing

Thanks for helping. Please open an issue before a large pull request. New components start as a [component RFC](https://github.com/codebysandeep/htmluikit/issues/new?template=component-rfc.yml).

## Setup

You need Node 22.14 or later. The repo pins its pnpm version in `package.json`.

```bash
pnpm install
pnpm exec playwright install chromium firefox webkit
```

## Commands

| Command              | Does                                                          |
| -------------------- | ------------------------------------------------------------- |
| `pnpm lint`          | Biome lint and format check                                   |
| `pnpm format`        | Fix formatting                                                |
| `pnpm build`         | Build every package (tokens into `packages/tokens/dist/`)     |
| `pnpm test`          | Build, then unit tests (Node) and browser tests (Playwright)  |
| `pnpm test:unit`     | Unit tests only: tokens, contrast, data                       |
| `pnpm data:baseline` | Regenerate `data/baseline.json` after a `web-features` update |
| `pnpm changeset`     | Describe your change for the changelog                        |

## Pull requests

- Add a changeset (`pnpm changeset`) if you change a published package.
- All checks must pass.
- Follow the rules in the [ADRs](docs/adr): web standards only, no runtime dependencies, strict CSP, accessible by default.

By contributing, you agree to follow the [Code of Conduct](CODE_OF_CONDUCT.md).
