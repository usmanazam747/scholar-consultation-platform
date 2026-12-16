# Scholar Consultation Platform (front-end prototype)

A single-page marketing site for a study-abroad consultancy: university admissions, scholarships, Ausbildung (German vocational training) and visa services. **This is a front-end prototype, not a running business or a full-stack app.**

## What is real and what is placeholder

| Real (working code) | Placeholder (not real) |
|---|---|
| Responsive one-page layout, animated sections | **All testimonials, names, photos (stock avatars) and success claims are fictional.** |
| Scholarship finder: filters by country, field, level and funding type over a built-in list | The scholarship list is sample data and not verified; do not rely on it. |
| Contact form with schema validation (React Hook Form + Zod) | Forms do not send anywhere: submit shows a success state after a simulated delay. |
| Ausbildung and visa-service sections, blog teaser | Blog posts and prices are sample copy. |

There is no backend, database, authentication or tests.

## Stack

React 18 · Vite 5 · Tailwind CSS 3 · Framer Motion · React Hook Form · Zod · Lucide icons

## Run it

Needs Node 20+.

```bash
npm ci
npm run dev
```

Production build:

```bash
npm run build
```

## Structure

`src/App.jsx` composes the sections; each lives in `src/components/` (`Hero`, `Services`, `ScholarshipFinder`, `AusbildungSpotlight`, `VisaServices`, `HowItWorks`, `Testimonials`, `Blog`, `Contact`, ...).

## What a real version would need

A backend for leads and consultations, verified scholarship data from official sources, real (consented) testimonials, and legal pages. Until then this stays a UI prototype.
