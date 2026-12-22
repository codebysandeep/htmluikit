# 5. Framework recipes, not wrapper packages

Status: Accepted

## Context

Teams use React, Angular, Vue and web components. Wrapper packages per framework multiply maintenance.

## Decision

Components stay plain HTML and CSS. Each component page shows tested usage in React, Angular, Vue and inside a Shadow DOM custom element. CI runs the component tests against each recipe.

## Consequences

No framework packages to keep in sync. Teams copy a recipe instead of installing a wrapper.
