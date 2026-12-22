# 8. Multi-brand design tokens

Status: Accepted

## Context

Enterprises often run several brands on one component set.

## Decision

Tokens follow the DTCG 2025.10 format (a W3C Community Group report). Each brand is a folder under `packages/tokens/brands/` with light and dark values, built to one CSS file of `--huk-*` custom properties per brand. Users pick a brand by loading its file, or with `data-huk-brand` on any ancestor. CI checks WCAG 2.2 AA contrast for every brand and mode.

## Consequences

Adding a brand needs no component changes. Two brands ship first: `default` and `contrast`.
