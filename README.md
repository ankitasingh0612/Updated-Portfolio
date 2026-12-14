# Ankita Singh — Developer Portfolio

Personal portfolio website for **Ankita Singh** (MERN Stack Developer, Frontend Developer, Web Developer, and Computer Science Engineering graduate), built with **React**, **Vite**, **Tailwind CSS**, and **Framer Motion**.

---

## Features & Sections

- **Hero:** Role summary (`MERN Stack Developer • Frontend Developer • Web Developer • Computer Science Engineering Student`), key highlights, and quick navigation to projects, CV, and contact.
- **About & Skills:** Categorized skills across Frontend (`React.js`, `JavaScript`, `HTML`, `CSS`, `Bootstrap`), Backend (`Node.js`, `Express.js`, `REST APIs`), Databases (`MongoDB`, `MySQL`), Languages (`Python`, `JavaScript ES6+`), and Tools (`Git`, `GitHub`, `Postman`).
- **Official Resume Preview:** High-resolution resume preview (`src/assets/Ankita_Singh_Resume.png`) with click-to-enlarge fullscreen modal.
- **Experience & Projects:** Internship details and featured full-stack MERN projects (**Real Estate Website — Quirex** and **News Portal Website — NewsTrack**) with GitHub repository and live deployment links.
- **Education, Certifications & Achievements:** Academic timeline, certifications, and extracurricular achievements.
- **Theme Toggle & Contact:** Dark/light theme switching and direct contact links.

---

## Tech Stack

- **Framework:** React 19 (`react`, `react-dom`)
- **Build Tool:** Vite 8 (`vite`, `@vitejs/plugin-react`)
- **Styling:** Tailwind CSS 4 (`tailwindcss`, `@tailwindcss/vite`)
- **Animations:** Framer Motion (`framer-motion`)
- **Icons:** Lucide React (`lucide-react`)
- **Linter:** Oxlint (`oxlint`)

---

## Project Structure

```text
ankita singh portfolio/
├── public/
│   ├── Ankita_Singh_Resume.pdf
│   ├── Ankita_Singh_Resume.png
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   │   ├── Ankita_Singh_Resume.pdf
│   │   ├── Ankita_Singh_Resume.png
│   │   └── ...
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Resumes.jsx
│   │   ├── Experience.jsx
│   │   ├── Projects.jsx
│   │   ├── Certifications.jsx
│   │   ├── Education.jsx
│   │   ├── Achievements.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   └── Icons.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   ├── main.jsx
│   └── portfolioData.js
├── index.html
├── package.json
├── vite.config.js
└── .oxlintrc.json
```

---

## Local Setup & Running Process

### Prerequisites

- **Node.js** (v18 or later recommended) and **npm**
- **Git**

### 1. Clone the Repository

```bash
git clone https://github.com/ankitasingh0612/Updated-Portfolio.git
cd Updated-Portfolio
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the Development Server

```bash
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173/`) in your browser. Changes to source files reload automatically via HMR.

### 4. Lint the Code

```bash
npm run lint
```

### 5. Build for Production

```bash
npm run build
```

This generates the optimized production bundle inside the `dist/` folder.

### 6. Preview the Production Build

```bash
npm run preview
```

---

## Updating Content & Resume

- **Portfolio Data:** Edit `src/portfolioData.js` to update profile details, hero titles, skills, education, projects, experience, achievements, navigation links, and social profiles.
- **Hero Metrics:** Edit `src/components/Hero.jsx` to update top summary badges or CTA buttons.
- **Resume / CV:** Update `src/assets/Ankita_Singh_Resume.png` (rendered in `src/components/Resumes.jsx`) along with `src/assets/Ankita_Singh_Resume.pdf` and `public/Ankita_Singh_Resume.pdf`.

---

## Git Push & Deployment Process

### Push Updates to GitHub

```bash
git status
git add .
git commit -m "Update portfolio content"
git push origin main
```

### Deploy (e.g., Vercel / Netlify)

- **Build Command:** `npm run build`
- **Output Directory:** `dist`

---

## Author & Links

- **Name:** Ankita Singh
- **GitHub:** https://github.com/ankitasingh0612
- **LinkedIn:** https://www.linkedin.com/in/ankita-singh-73a600252/
- **Email:** singhankit919869@gmail.com
