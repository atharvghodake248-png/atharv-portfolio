# Atharv Mangesh Ghodake — Personal Portfolio

A fast, fully static personal portfolio website built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Tech Stack

- **Framework:** React 18 + Vite
- **Styling:** Tailwind CSS (Dark mode default + Light mode toggle)
- **Animations:** Framer Motion (with reduced-motion support)
- **Icons:** Lucide React
- **Hosting:** Static build (`dist/`), compatible with Vercel Hobby & GitHub Pages

## Project Structure

```text
atharv-portfolio/
├── public/
│   ├── favicon.svg
│   └── resume.pdf
├── src/
│   ├── components/
│   │   ├── Footer.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectVisuals.jsx
│   │   ├── Reveal.jsx
│   │   └── SectionHeading.jsx
│   ├── data/
│   │   └── portfolioData.js
│   ├── sections/
│   │   ├── About.jsx
│   │   ├── Certifications.jsx
│   │   ├── Contact.jsx
│   │   ├── Education.jsx
│   │   ├── Experience.jsx
│   │   ├── Hero.jsx
│   │   ├── Projects.jsx
│   │   ├── Research.jsx
│   │   └── Skills.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

## Adding Your Profile Photo

The Hero section is pre-configured to automatically display your personal photograph without editing any code:

1. Place your photo at `src/assets/profile.jpg` (also supports `.jpeg`, `.png`, or `.webp`).
2. Rebuild or restart the dev server — `src/components/ProfilePhoto.jsx` uses `import.meta.glob` to automatically detect and crop it cleanly (`object-cover`).

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```
4. Preview the production build locally:
   ```bash
   npm run preview
   ```

## Deployment

### Option 1: Vercel Hobby (via GitHub)

1. Push this repository to GitHub.
2. Go to [vercel.com](https://vercel.com) and import the repository.
3. Keep the default Vite settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy** (no environment variables or backend required).

### Option 2: GitHub Pages

1. Run `npm run build` to generate the static `dist/` folder.
2. Note: `vite.config.js` is configured with `base: './'` so assets resolve cleanly on both root domains and GitHub Pages subpaths.
3. Deploy the `dist/` directory using GitHub Actions (`actions/deploy-pages`) or `gh-pages`:
   ```bash
   npx gh-pages -d dist
   ```
