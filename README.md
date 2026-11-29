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
| `theme.css` | Extra styling; every selector starts with `[data-site-theme='<your key>']` |

## Rules Kashef checks on upload

- The key is 3–60 lowercase letters, digits or dashes; start it with your company name.
- Colours are `#RRGGBB`; sizes are numbers with `rem`, `em` or `px`; fonts load from `fonts.googleapis.com`.
- Every CSS selector starts with your theme; no `@import`; `url()` only for `data:` images and fonts; under 100 KB.

`npm test` runs the same basic checks locally. Full guide: [Theme development](https://kashef.cloud/docs/developers/theme-development).

## License

[MIT](LICENSE) © Kashef LLC
