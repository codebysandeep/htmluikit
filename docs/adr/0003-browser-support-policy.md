# 3. Browser support policy

Status: Accepted

## Context

Enterprise teams support browser versions older than the latest release.

## Decision

A component may use a web feature only if:

1. the feature is Baseline Widely available according to the `web-features` package, or
2. the component has a tested fallback that works in the last 2 major versions of Chrome, Edge, Firefox and Safari, documented on the component page.

Support data comes from `web-features`, never typed by hand.

## Consequences

Newer features ship with a fallback, which adds testing work. CI tests older Chrome and Firefox versions; Safari fallbacks are checked on real devices before each release.
