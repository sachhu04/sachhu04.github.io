# Sachin Singh — Portfolio

My personal website, where I share my projects and a bit about my experience.

**Live site:** [sachhu04.github.io](https://sachhu04.github.io/)

Built with Astro, React, TypeScript, and Tailwind CSS.

## Local development

You'll need Node.js 22.12 or newer and npm. The deployment workflow uses Node.js 24.

```sh
npm ci
npm run dev
```

Open the local address printed by Astro, typically `http://localhost:4321`.

```sh
npm run build
npm run preview
```

The build checks the Astro files and writes the site to `dist/`. Use `npm run preview` to view that build locally.

## Customization

| Content | File |
| --- | --- |
| Name, introduction, contact details, social links, and resume path | `src/data/profile.ts` |
| Professional experience | `src/data/experience.ts` |
| Projects, descriptions, technology, screenshots, and links | `src/data/projects.ts` |
| Technical skills | `src/data/skills.ts` |
| Education | `src/data/education.ts` |
| Achievements | `src/data/achievements.ts` |

Project screenshots live in `src/assets/projects/`. When replacing one, update its import and alt text in `src/data/projects.ts`. Astro generates responsive WebP images during the build.

To update the resume, replace `public/Sachin-Singh-Resume.pdf`. If the filename changes, update `resumePath` in `src/data/profile.ts` too.

Global colors and typography are defined in `src/styles/theme.css` and `tailwind.config.mjs`. The favicon and social preview live in `public/`. The canonical site address is configured in `astro.config.mjs`.

The contact form uses Formspree. Its endpoint is in `src/components/contact.astro`, and the form must be enabled in the Formspree dashboard. The endpoint is visible in the page source. Keep account API keys private. You can restrict form submissions to `sachhu04.github.io` in the Formspree project settings.

## GitHub Pages

In the repository's **Settings → Pages**, select **GitHub Actions** as the source. This lets GitHub build the Astro site.

Pushes to `main` build the site but don't deploy it. To publish, go to **Actions → Build and deploy to GitHub Pages → Run workflow**, select `main`, and run it. Check that both the build and deploy jobs pass.

## Attribution and licenses

Based on [Dark Minimal](https://github.com/Gothsec/dark-minimal) by Oscar Hernandez, imported from [revision `6dcad43`](https://github.com/Gothsec/dark-minimal/tree/6dcad43d85d1be78c310e5ce3b5f088349ae0da2). The template's [MIT license](public/dark-minimal-LICENSE.txt) is included in the repository and static build.

The self-hosted Space Grotesk font is distributed under the [SIL Open Font License](public/fonts/OFL-Space-Grotesk.txt). The Latin variable font comes from `@fontsource-variable/space-grotesk` version `6.0.1`.
