# rangeldev73.github.io

[🇧🇷 Português](README.PT-BR.md)

Source code of my personal portfolio: **https://rangeldev73.github.io**

Built with [Astro](https://astro.build) and TypeScript, deployed to GitHub Pages by GitHub Actions on every push to `main`. The site is bilingual: English at `/` and Portuguese at `/pt/`.

## Running locally

Requires Node.js 22.12 or newer.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # type check + static build into dist/
```

## Adding a new project

Each project is one YAML file in `src/content/projects/`. Create a new file (the file name becomes the project id) following this shape:

```yaml
title: My New Project
featured: true        # true = featured card, false = "More projects" list
order: 60             # lower numbers appear first (gaps of 10 leave room to insert)
summary:
  en: One or two sentences about what it does.
  pt: Uma ou duas frases sobre o que ele faz.
highlights:
  en:
    - Most interesting technical point
  pt:
    - Ponto técnico mais interessante
stack: [Java 21, Spring Boot, PostgreSQL]
repos:
  - label: GitHub
    url: https://github.com/Rangeldev73/my-new-project
demo: https://optional-live-demo.example.com   # optional
```

The schema lives in `src/content.config.ts`. If a field is missing or has the wrong type, `npm run build` fails and tells you which one.

## Structure

```
src/
├── assets/             images optimized at build time (profile photo)
├── content/projects/   one YAML file per project
├── content.config.ts   schema of the projects collection
├── data/profile.ts     personal info, about text, skills, education
├── i18n/ui.ts          interface texts in English and Portuguese
├── components/         one component per section of the page
├── layouts/            base HTML layout
├── pages/              routes: index.astro (/) and pt/index.astro (/pt/)
└── styles/global.css   colors, fonts and shared classes
```
