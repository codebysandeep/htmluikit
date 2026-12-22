# 7. Supply chain: provenance and SBOM

Status: Accepted

## Context

Security teams need to verify where a package came from and what it contains.

## Decision

- Publish to npm only from GitHub Actions through trusted publishing (OIDC), with no stored token. npm adds provenance automatically.
- Attach a CycloneDX SBOM per package to every GitHub Release.
- Pin GitHub Actions to commit SHAs and give workflows read-only permissions by default.
- Run OpenSSF Scorecard, CodeQL, Dependabot and secret scanning.

## Consequences

Every published version links to the exact commit and workflow that built it. Releases cannot be published from a laptop.
