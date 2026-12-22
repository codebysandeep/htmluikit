# 4. pnpm workspaces and Changesets

Status: Accepted

## Context

Tokens, components, the CLI and the website change at different rates and need their own versions.

## Decision

Use a pnpm workspaces monorepo with packages `@htmluikit/tokens`, `@htmluikit/components`, `htmluikit` (CLI) and the private site app. Use Changesets for versions and changelogs. pnpm is a development tool only; users install with npx, bunx, pnpm dlx or yarn dlx.

## Consequences

One repo, independent versions, a changelog per package. No task caching; it can be added later with Turborepo without changing the layout.
