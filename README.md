# Adityanarayan Tiwari - Portfolio

A responsive portfolio for a Senior Full Stack Engineer, built with React, TypeScript, React-Bootstrap, and React Router.

## Run locally

```sh
npm install
npm run dev
```

Use `npm run lint` and `npm run build` to validate the project.

## Routes

- `/` — Introduction, areas of expertise, technology stack, and selected projects
- `/about` — Experience, education, and certifications
- `/services` — Engineering capabilities and technology stack
- `/portfolio` — Selected projects
- `/contact` — Email, phone, location, and professional links
- `/resume` — Resume preview and download

The resume PDF is served from `public/assets/Adityanarayan_Tiwari_Resume.pdf`.

## Source structure

- `src/app/` — Browser router and route definitions
- `src/layouts/` — Shared page layout
- `src/components/` — Navigation, hero, and reusable sections/cards
- `src/data/` — Profile, experience, projects, and skills sourced from the resume
- `src/pages/` — Route-level pages
- `public/assets/` — Public files such as the resume PDF
