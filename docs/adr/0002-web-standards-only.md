# 2. Web standards only, no runtime dependencies

Status: Accepted

## Context

UI libraries add JavaScript weight and framework lock-in. Browsers now ship popover, dialog, details and anchor positioning natively.

## Decision

Components use HTML, CSS and WAI-ARIA only. ARIA is added only where a native element does not provide the role or state. JavaScript is used only where the browser needs it, at most about 50 lines per component. No runtime dependencies.

## Consequences

Components work in any stack and without a build step. Some patterns wait until the browser feature they need is available (see ADR 3).
