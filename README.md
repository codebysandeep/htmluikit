# HTML UI Kit

Modern UI from native HTML and CSS. No framework.

[![npm](https://img.shields.io/npm/v/htmluikit)](https://www.npmjs.com/package/htmluikit)
[![license](https://img.shields.io/npm/l/htmluikit)](LICENSE)
[![CI](https://github.com/codebysandeep/htmluikit/actions/workflows/ci.yml/badge.svg)](https://github.com/codebysandeep/htmluikit/actions/workflows/ci.yml)
[![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/codebysandeep/htmluikit/badge)](https://scorecard.dev/viewer/?uri=github.com/codebysandeep/htmluikit)

> **Early release (0.0.1).** One component is available today (Disclosure). The first full set is planned for mid-2027. See [the roadmap](#roadmap).

HTML UI Kit turns modern web-standard features (popover, dialog, details, anchor positioning) into ready-to-use components that are accessible, tested in Chrome, Edge, Firefox and Safari, and easy to theme with design tokens. Add a component to any project, then own and edit the code. It works with plain HTML sites, CMS templates and any framework.

Built on HTML, CSS and WAI-ARIA only. Zero runtime dependencies.

## Why

Browsers can now do things that used to need a JavaScript library: tooltips, menus, dialogs, accordions. But a good native component combines several features (popover, anchor positioning, keyboard handling, ARIA, animation, reduced motion, a fallback for older browsers), and each one is documented on a different page. So most teams still install a library.

HTML UI Kit does that work once, tests it in every major browser, and hands you the finished component.

## Try it now: Disclosure

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/htmluikit/disclosure.css">

<details class="huk-disclosure">
  <summary>Shipping details</summary>
  <p>Orders ship within two business days.</p>
</details>
```

It is plain `<details>` and `<summary>`: keyboard and screen reader support come from the browser. Styles sit inside a cascade layer with low specificity, so any rule you write wins.

A CLI that copies components into your project (`npx htmluikit add <component>`) arrives with version 0.1.

## Principles

- **Web standards only:** HTML, CSS and WAI-ARIA. ARIA only where a native element doesn't already provide the role.
- **No framework, no runtime dependencies.** Plain HTML works anywhere.
- **Every browser:** features are Baseline Widely available, or have a tested fallback for the last 2 major versions of Chrome, Edge, Firefox and Safari.
- **Accessible by default:** keyboard support, screen reader checks and WCAG 2.2 AA contrast, in light and dark.
- **Easy to theme and override:** DTCG design tokens become CSS custom properties; styles live in a low-specificity cascade layer.
- **Enterprise ready:** works under a strict Content-Security-Policy, with an accessibility conformance report and signed, traceable releases.

## Roadmap

| Version | Components                                                                                     |
| ------- | ---------------------------------------------------------------------------------------------- |
| 0.1     | Tooltip, Dropdown menu, Modal dialog, Side drawer, Accordion, Disclosure, Toast, Styled select |
| 0.2     | Page transition, Scroll progress bar, Auto-growing textarea, Snap carousel                     |
| Later   | More components as browser support allows                                                      |

## Contributing

Issues and ideas are welcome. Please open an issue before a large pull request.

## License

[MIT](LICENSE)

## Author

Created by [Sandeep Upadhyay](https://sandeepupadhyay.com).
