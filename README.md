# Adult TB Regimen Guide
### คู่มือสูตรยารักษาวัณโรค

A bedside reference for tuberculosis treatment in adults in Thailand, based on the Thailand National Tuberculosis
Control Programme Guideline 2021 (NTP 2021), by Warodom Phaenthong, M.D.
It is one self-contained HTML page (`tb-regimen-guide.html`, opened by `index.html`) that runs in the browser, in English
and Thai, with no installation and no data sent anywhere.

It is decision support for healthcare professionals, not a substitute for the guideline, product labels or clinical judgement.

**Open it:** https://sirmarkthemighty-ctrl.github.io/TB_Regimen_Guide/

## What it contains

- 19 anti-TB medicines (adults; includes the Forecox-Trac 4-FDC and pretomanid): forms and strengths registered in Thailand, dose and maximum dose, side effects, kidney and liver
  advice, pregnancy, monitoring, Thai NLEM 2569 list type, with a source line for each fact.
- TB Regimens window: DS-TB, mono-H resistant (Hr-TB), mono-R resistant (RR-TB) and MDR-TB, each with definitions and a
  weight-based dose calculator with creatinine clearance (Cockcroft-Gault), kidney dosing and a printable treatment plan.
- Follow-up and monitoring schedules (DS-TB, shorter and longer drug-resistant regimens) and treatment outcome definitions.
- DILI and re-challenge, drug allergy and rash (with desensitization protocols), special populations, treatment
  interruption, and LTBI / TPT guides.
- Search, filters (WHO group, organ toxicity, kidney, NLEM b / s / ex), grid, list and table views, comparison of up to
  3 drugs, light and dark themes.

Tap the version badge next to the title for the changelog.

## Source and build

`tb-regimen-guide.html` is generated; edit the files in `tb-regimen-src/` instead:

- `app.jsx`: the page, windows, calculator and changelog
- `drugsData.js`: the 19 drugs; `regimensData.js`: regimen tables
- `sourcesData.js`: references, the source line of each fact, NLEM data and maximum doses
- `translations.js`: interface text (English and Thai); `icons.js`: icons
- `shell.html`, `styles.css`, `tailwind.config.js` (with `shared/bedside-ui/tailwind.preset.js`): page skeleton and styles

Build with Node.js. The build expects its tools in `%LOCALAPPDATA%\med-apps-build`
(`npm install @babel/standalone react@18 react-dom@18 tailwindcss@3 terser` in that folder):

```
node build-tb-guide.js
```

## Licence

CC BY-NC-SA 4.0. See `NOTICE` for what the licence covers and what it does not.
