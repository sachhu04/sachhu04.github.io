# Sachin Singh — Portfolio

A static portfolio for Sachin Singh, a computer science student at IIIT Kottayam. It showcases professional experience, engineering projects, technical skills, education, and contact details.

[Visit the portfolio](https://sachhu04.github.io/)

The site uses Astro, React, TypeScript, and Tailwind CSS. Project screenshots and the Space Grotesk font are served locally.

## Features

- Responsive, dark-themed layout with section navigation and reduced-motion support.
- Featured projects with screenshots, technical highlights, source repositories, and live-site links.
- Experience, education, skills, achievements, and a downloadable resume.
- A Formspree contact form alongside direct email, phone, and social links.

## Local development

Use Node.js 22.12 or newer and npm. The GitHub Actions workflow uses Node.js 24.

```sh
npm ci
npm run dev
```

Open the local address printed by Astro, typically `http://localhost:4321`.

```sh
npm run build
npm run preview
```

The build runs Astro's type checker and writes the static site to `dist/`. The preview command serves that production build locally.

## Customization

| Content | File |
| --- | --- |
| Name, introduction, contact details, social links, and resume path | `src/data/profile.ts` |
| Professional experience | `src/data/experience.ts` |
| Projects, descriptions, technology, screenshots, and links | `src/data/projects.ts` |
| Technical skills | `src/data/skills.ts` |
| Education | `src/data/education.ts` |
| Achievements | `src/data/achievements.ts` |

Project screenshots are stored in `src/assets/projects/`. Update the image import and descriptive alt text in `src/data/projects.ts` when replacing one. Astro generates responsive WebP variants during the build.

The downloadable resume is `public/Sachin-Singh-Resume.pdf`. Replace that file with an updated PDF, or update `resumePath` in `src/data/profile.ts` to match a different file in `public/`. Update the resume separately when portfolio data changes.

Global colors and typography are defined in `src/styles/theme.css` and `tailwind.config.mjs`. The favicon and social preview live in `public/`. The canonical site address is configured in `astro.config.mjs`.

The contact form endpoint is configured in `src/components/contact.astro`. Formspree must be enabled and configured to receive messages for that form. Its submission endpoint is part of the generated page. Account API keys should remain private and are not needed by this site. The form can be configured in the Formspree dashboard to restrict submissions to `sachhu04.github.io`.

## GitHub Pages

The site address is [sachhu04.github.io](https://sachhu04.github.io/). In the repository's **Settings → Pages**, select **GitHub Actions** as the build and deployment source. This uses the Astro build output instead of the default Jekyll builder.

The workflow in `.github/workflows/deploy.yml` builds the site and uploads `dist/` on pushes to `main`. It deploys only when manually started from **Actions → Build and deploy to GitHub Pages → Run workflow**. Select `main` and run it after the site has been approved for publication. The workflow uses the `github-pages` environment.

A successful local build does not verify the hosted Pages configuration. Review the Actions run and the deployed site after the first release.

## Attribution and licenses

Based on [Dark Minimal](https://github.com/Gothsec/dark-minimal) by Oscar Hernandez, imported from [revision `6dcad43`](https://github.com/Gothsec/dark-minimal/tree/6dcad43d85d1be78c310e5ce3b5f088349ae0da2). The template's [MIT license](public/dark-minimal-LICENSE.txt) is included in the repository and static build.

The self-hosted Space Grotesk font is distributed under the [SIL Open Font License](public/fonts/OFL-Space-Grotesk.txt). The Latin variable font comes from `@fontsource-variable/space-grotesk` version `6.0.1`.
