# Disclosure: manual checks

Automated checks (behavior, axe, contrast, strict CSP, visual, ACR) run on every pull request. These are done by hand before each release and recorded here.

| Check          | Browser and assistive tech  | Result                    | Date | By  |
| -------------- | --------------------------- | ------------------------- | ---- | --- |
| Screen reader  | NVDA + Firefox              | Not yet tested            |      |     |
| Screen reader  | NVDA + Chrome               | Not yet tested            |      |     |
| Screen reader  | VoiceOver + Safari (macOS)  | Not yet tested            |      |     |
| Screen reader  | VoiceOver + Safari (iOS)    | Not yet tested            |      |     |
| Screen reader  | TalkBack + Chrome (Android) | Not yet tested            |      |     |
| Forced colors  | Windows High Contrast, Edge | Not yet tested            |      |     |
| Zoom           | 200% and 400%, Chrome       | Not yet tested            |      |     |
| Reduced motion | Any                         | Not applicable: no motion |      |     |
| Right-to-left  | `dir="rtl"`, Chrome         | Not yet tested            |      |     |
| Find in page   | Chrome, Firefox, Safari     | Not yet tested            |      |     |

Expected screen reader output: the summary is announced as a button (or "summary") with its text and "collapsed" or "expanded"; Enter or Space toggles it.
