# 🚀 SaaS Landing Page UI

A modern, clean, and responsive **SaaS startup landing page** built using **React + Vite + Tailwind CSS**, following a **compound component architecture**.  
Designed with a professional white theme, strong typography, soft shadows, rounded cards, and scalable UI components — perfect for portfolios and startup demos.

---

## 🌐 Live Demo
👉 Add live link here (Netlify / Vercel)

---

## 📸 Preview

This project includes:
- Sticky navbar with CTA
- Hero section with dashboard preview
- Features section with icons
- How-it-works flow
- Pricing plans
- Testimonials
- Final call-to-action
- Footer

---

## 🛠 Tech Stack

- **React 18**
- **Vite**
- **Tailwind CSS**
- **React Icons**
- **Git & GitHub**

---

## ✨ Features

- ⚡ Fast development with Vite
- 📱 Fully responsive (mobile-first)
- 🎨 Clean white-theme professional UI
- 🧩 Compound component–based architecture
- ♻️ Reusable & scalable components
- 🌈 Smooth hover and transition effects
- 🚀 Production-ready build

---

## 🧠 Architecture Pattern

This project uses the **Compound Component Pattern**, enabling clean and semantic JSX usage:

```jsx
<Navbar>
  <Navbar.Logo />
  <Navbar.Links />
  <Navbar.CTA />
</Navbar>

Folder Structure
src/
 ├─ components/
 │   ├─ Navbar.jsx
 │   ├─ Hero.jsx
 │   ├─ Features.jsx
 │   ├─ Pricing.jsx
 │   ├─ Testimonials.jsx
 │   ├─ FinalCTA.jsx
 │   └─ Footer.jsx
 ├─ App.jsx
 ├─ main.jsx
 └─ index.css

🚀 Getting Started
1️⃣ Clone Repository
git clone https://github.com/pavankrishtaiahveguru/saas-landing-ui.git

2️⃣ Go to Project Folder
cd saas-landing-ui

3️⃣ Install Dependencies
npm install

4️⃣ Run Development Server
npm run dev


Open in browser:

http://localhost:5173

🏗 Build for Production
npm run build


Production files will be generated in the dist/ folder.

🌍 Deployment
Netlify
Build Command: npm run build
Publish Directory: dist

Vercel
vercel


# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
