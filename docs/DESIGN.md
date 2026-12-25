# Design guide

A researcher's notebook: warm paper, serif headings, one teal accent. Applies to the start page and all theme pages. The restaurant, Dresden, day-trip and Learn German sites keep their own look.

## Colours

| Role | Light | Dark | Theme pages | Start page |
|---|---|---|---|---|
| Background | `#EAE6DC` | `#1A201E` | `--global-bg-color` | `--paper` |
| Raised surface, footer | `#E1DCCC` | `#232B28` | `--global-surface-color` | `--paper-deep` |
| Text | `#21241F` | `#E4E1D6` | `--global-text-color` | `--ink` |
| Secondary text | `#5B5F52` | `#A9AC9E` | `--global-text-color-light` | `--ink-soft` |
| Links, focus | `#1F6F63` | `#6FC2B2` | `--global-link-color` | `--signal` |
| Link hover | `#154C43` | `#9FD9CC` | `--global-link-color-hover` | `--signal-deep` |
| Thin lines | `#C7C0AC` | `#36403C` | `--global-border-color` | `--rule` |

- Use the variables, not raw colour codes, so dark mode keeps working.
- Teal is for links and focus, not decoration. On the raised surface, links use the text colour (teal is too pale there).
- Colours are defined in `_sass/theme/` and again in `index.html` and `_pages/wifi-speed.html`. Change all of them, plus `theme-color` in `_includes/head/custom.html`.

## Type and layout

- Newsreader for headings (weight 400 or 500, never bold), Work Sans for everything else.
- Separate things with thin lines and white space, not cards, boxes or shadows.
- Text is at most `44rem` wide. Pages must work at 320px without scrolling sideways.
- Keep motion rare, and off for `prefers-reduced-motion`.
- Photos by others show author and licence, both linked.
- New styles go in `_sass/layout/_identity.scss`.

## Tone

- First person, plain and specific: "I build software for Wi-Fi experiments."
- Short sentences. No superlatives, sales language or exclamation marks.
- Never invent facts, results or opinions for Martin. Leave them out or ask.
