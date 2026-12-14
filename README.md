# Aakash Nerkar — Portfolio

Personal developer portfolio built with **React 19**, **Vite** and **Tailwind CSS v4**.

## Scripts

```bash
npm install      # install dependencies
npm run dev      # start the dev server
npm run build    # production build to dist/
npm run preview  # preview the production build
npm run lint     # run ESLint
```

## Structure

```
src/
  components/      One component per section + shared pieces
    SectionHeader  Eyebrow / title / lead used by every section
    BrandIcons     GitHub & LinkedIn SVG icons
  data/profile.js  Name, email, social links, resume path, nav links
  hooks/           useActiveSection (navbar active state)
  index.css        Design tokens (@theme) and reusable classes
public/            profile photo, resume.pdf, favicon
```

## Editing content

- **Contact details / social links:** `src/data/profile.js`
- **Project links:** fill `github` / `demo` in `src/components/Projects.jsx`; the buttons appear automatically.
- **Resume:** replace `public/resume.pdf`.

## Design system

Shared classes live in `src/index.css`: `container-page`, `section`, `eyebrow`,
`section-title`, `section-lead`, `card`, `card-hover`, `icon-box`, `tag`,
`bullet-list`, `btn`, `btn-primary`, `btn-secondary`, `btn-sm`, `link-muted`.
Surfaces use the `page`, `surface` and `card` color tokens.
