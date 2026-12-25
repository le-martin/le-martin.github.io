# Design guide

How le-martin.github.io looks and sounds. Read this before adding or restyling a page. It describes the site as it is; if you change the design on purpose, update this file in the same pull request.

## The idea

A researcher's notebook: warm paper, ink, serif headings and one teal accent. Quiet and typographic. Thin lines and white space separate things, not boxes and shadows.

The one decorative element is the teal step line on the start page. It shows a rate-adaptation algorithm trying rates and settling on the best one, so it means something. Keep new decoration to that standard, or leave it out.

## Where it applies

| Pages | Design |
|---|---|
| `/`, `/portfolio/`, `/phd/`, `/phd/cv/`, `/learned/`, 404 and any new page | This guide |
| `/restaurant/`, `/dresden/`, `/ausflug-*/`, `/learn-german/` | Their own look. Don't restyle them to match, and don't borrow from them |

## Colours

| Role | Light | Dark | Theme pages | Start page |
|---|---|---|---|---|
| Background | `#EAE6DC` | `#1A201E` | `--global-bg-color` | `--paper` |
| Raised surface, footer, code | `#E1DCCC` | `#232B28` | `--global-surface-color` | `--paper-deep` |
| Text | `#21241F` | `#E4E1D6` | `--global-text-color` | `--ink` |
| Secondary text | `#5B5F52` | `#A9AC9E` | `--global-text-color-light` | `--ink-soft` |
| Links, focus, accent | `#1F6F63` | `#6FC2B2` | `--global-link-color`, `--global-accent-color` | `--signal` |
| Link hover | `#154C43` | `#9FD9CC` | `--global-link-color-hover` | `--signal-deep` |
| Thin lines | `#C7C0AC` | `#36403C` | `--global-border-color` | `--rule` |
| Stronger lines, link underlines | `#B4AC92` | `#4A5550` | `--global-dark-border-color` | `--rule-strong` |

- Use the variables, never raw colour codes, so dark mode keeps working.
- Teal is the only accent. Use it for things you can click and for focus, not for decoration or large areas.
- Text needs a contrast of at least 4.5:1. All text colours reach that on the background. On the raised surface, light-mode teal reaches only 4.36:1, so use the text colour for links there, as the footer does.
- The start page keeps its own copy of the colours. Change a colour in all of these: `_sass/theme/_default.scss`, `_sass/theme/_dark.scss`, `index.html` (light once, dark twice, `theme-color`) and `_includes/head/custom.html`.

## Type

- **Newsreader** (serif): headings and the site name. Weight 400 or 500, never bold, with slightly tight letter spacing.
- **Work Sans** (sans-serif): everything else. 400 for text, 500 or 600 for emphasis.
- Section headings on the start page are italic Newsreader in the secondary text colour.

| Element | Size on theme pages |
|---|---|
| Page title | `clamp(2.2rem, 5vw, 3.1rem)` |
| `h2` | `1.65rem`, with a thin line above |
| `h3` | `1.2rem` |
| Text | `1rem`, line height 1.6 |
| Details such as dates and sources | `0.875rem`, secondary text colour |

## Layout

- Text is at most `44rem` wide. The start page is at most `1040px` wide.
- Lists are rows separated by thin lines, as on `/learned/` and under "Side projects". Avoid grids of cards.
- Corners are square or `2px`. Only the portrait and the theme button are round.
- Every page must work at 320px wide without scrolling sideways.

## Links, motion and accessibility

- Links in text are teal with a thin underline. The underline takes the text's colour on hover.
- Keyboard focus is a 2px teal outline. Never remove it.
- Keep motion rare, and switch it off for `prefers-reduced-motion`.
- Mark text in another language with `lang`, for example `lang="ko"`.
- Give pictures alt text. Photos by others need the author and licence, both linked.

## Tone

- First person, plain and specific: "I build software for Wi-Fi experiments."
- Say what something is or does. No superlatives, no sales language, no exclamation marks.
- Explain a technical idea in everyday words first: "I teach Wi-Fi networks to pick the right speed."
- Short sentences. Headings and links in sentence case; names keep their own spelling.
- English is the main language. The side projects choose their own.
- Never invent facts, results or opinions for Martin. If something is missing, leave it out or ask.

## Adding a page

1. Create it in `_pages/` with `permalink`, `title`, `description` and `author_profile: true`. Add `seo_title` if the title is a sentence.
2. Use the existing styles. If you need new ones, put them in `_sass/layout/_identity.scss`.
3. Link it from `_data/navigation.yml`, and from `index.html` if visitors should find it there.
4. Run the `verify` skill, then look at the page on a phone and a desktop, in light and dark mode.
