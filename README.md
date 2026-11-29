# Dish Shift — website

Home, support (FAQ), **privacy policy** and **terms of use** for the Dish Shift game, in English
and Serbian (Latin). Static HTML and CSS without trackers; a small optional script sends Serbian,
Croatian, Bosnian and Montenegrin browsers to the Serbian pages. Deployed to GitHub Pages by
`.github/workflows/pages.yml` on every push to `main`.

| Page | URL |
| ------- | --- |
| Home | https://gmocelj.github.io/dishshift-support/ |
| Support | https://gmocelj.github.io/dishshift-support/support/ |
| Privacy | https://gmocelj.github.io/dishshift-support/privacy/ |
| Terms | https://gmocelj.github.io/dishshift-support/terms/ |

These four addresses are English pages that switch to Serbian for Serbian-language browsers;
explicit `/<locale>/` links (`en`, `sr-Latn`) keep their language. The Support and Privacy URLs
are the ones in the App Store and Google Play listings: never move them.

Contact for users: support@trevvy.app or this repository's Issues.

## Source

Every site file is generated from the game repository — do not edit the HTML here:

```sh
# in the game repo, from apps/dish_shift
python3 tool/site/export_site.py --output <path to this repo>
```

Sources there: `tool/site/content/<locale>.json` (page text), `tool/site/style.css`,
`tool/site/site.js` and `tool/site/assets/`. This README, the workflow and `.gitignore` are not
generated. A new top-level folder (e.g. a new language) also needs an entry in the workflow's
`cp -R` line.
