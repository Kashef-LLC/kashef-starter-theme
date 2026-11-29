# Kashef starter theme

A starting point for a [Kashef](https://kashef.cloud) website theme: the look of lab websites and patient apps.
Each lab keeps its own brand colours; your theme sets fonts, shapes, surfaces, cards, buttons and the main banner.

## Quick start

With the [Kashef CLI](https://github.com/Kashef-LLC/kashef-cli):

```bash
kashef login
kashef theme init sunrise --key acme-sunrise
cd sunrise && kashef theme dev     # uploads on every save; choose it in your development lab's Website settings
kashef theme submit
```

Or zip `theme.json` and `theme.css` and upload them in Kashef under **Admin → System → Developer apps → Website themes**.

## Files

| File | What it holds |
| --- | --- |
| `theme.json` | Key, version, names in English and Arabic, fonts, design tokens and default colours |
| `theme.css` | A commented tour of every place you can style; every selector starts with `[data-site-theme='<your key>']` |

## Everything in `theme.json`

| Field | Options |
| --- | --- |
| `fonts.heading`, `fonts.body` | A font name for English and for Arabic, loaded with `fonts.googleFontsUrl` (Google Fonts only) |
| `tokens.radius`, `tokens.radiusLg` | Corner sizes, such as `0.875rem` |
| `tokens.shadow` | The card shadow |
| `tokens.background`, `surface`, `surfaceAlt`, `surfaceContrast` | Page, cards, tinted sections, dark areas such as the footer (`#RRGGBB`) |
| `tokens.text`, `textContrast`, `muted`, `border` | Text, text on dark areas, secondary text, hairlines (`#RRGGBB`) |
| `tokens.heroStyle` | `split`, `centered` or `immersive` |
| `tokens.headerStyle` | `solid`, `glass` or `transparent` |
| `tokens.cardStyle` | `elevated`, `outlined` or `soft` |
| `tokens.buttonShape` | `rounded`, `pill` or `square` |
| `defaults.primary`, `defaults.secondary` | The colours a lab starts with; each lab then uses its own |
| `preview.colors` | Up to 6 colours for the theme picker card |

## Everything in `theme.css`

| Area | Hooks |
| --- | --- |
| Page and text | `.site-body`, `.site-page`, `.site-main`, `.site-heading`, `.site-section-title`, `.site-prose`, `:lang(ar)` |
| Frame | `.site-header`, `.site-footer`, `.site-bottom-bar` (patient app on phones) |
| Banner | `.site-hero` with `[data-hero-style='split' \| 'centered' \| 'immersive']`, `.site-hero-media`, `.site-eyebrow` |
| Sections | `[data-section-type='…']` (hero, stats, faq, offers, packages…), `[data-tone='alt']`, `[data-tone='primary']` |
| Pieces | `.site-card`, `.site-btn`, `.site-btn-primary`, `.site-btn-secondary`, `.site-btn-outline`, `.site-btn-ghost`, `.site-chip`, `.site-badge` |
| Results | `[data-flag]` on a result outside its reference range |
| Variables | `--site-primary` (and `-50` … `-900`), `--site-secondary`, surfaces, text, shape, fonts and states (listed at the top of `theme.css`) |

## Rules Kashef checks on upload

- The key is 3–60 lowercase letters, digits or dashes; start it with your company name.
- Colours are `#RRGGBB`; sizes are numbers with `rem`, `em` or `px`; fonts load from `fonts.googleapis.com`.
- Every CSS selector starts with your theme; no `@import`; `url()` only for `data:` images and fonts; under 100 KB.

`npm test` runs the same basic checks locally. Full guide: [Theme development](https://kashef.cloud/docs/developers/theme-development).

## License

[MIT](LICENSE) © Kashef LLC
