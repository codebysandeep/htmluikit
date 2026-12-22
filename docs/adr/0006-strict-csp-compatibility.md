# 6. Strict Content-Security-Policy compatibility

Status: Accepted

## Context

Enterprise sites often block inline scripts and styles with a Content-Security-Policy.

## Decision

Components contain no inline `<script>`, no `style` attributes and no inline event handlers. CI loads every component under:

`default-src 'self'; style-src 'self'; script-src 'self'`

and fails on any violation.

## Consequences

Components work on locked-down sites without `unsafe-inline`. Dynamic styling goes through classes and custom properties set from stylesheets.
