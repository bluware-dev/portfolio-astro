<div align="center">

# Blu Astro Portfolio Template

[🇪🇸 Versión en Español 🇪🇸](README.md)

**Professional Astro Portfolio Template – Multilanguage, Theming, and Modular Architecture**

_Principles: Clean Architecture, Performance-First, Strict TypeScript._

---

[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Astro](https://img.shields.io/badge/Astro-5+-FF5D01?logo=astro)](https://astro.build/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-4.1-38B2AC?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

</div>

## 📌 Overview

Template focused on **Astro SSG**, with **decoupled architecture**, **multilanguage support without dependencies**, and **FOUC-free theming** using Tailwind 4.1. Ideal for:

- Personal portfolios.
- Lightweight corporate websites.
- Users who want a cloneable, scalable setup with TypeScript and Astro.

The project acts as a **boilerplate**: clean, fully typed, and extendable structure.

## ⚡ Key Features

- **Astro SSG + SEO:** Full metadata, JSON-LD, and OpenGraph support.
- **Multilanguage without libraries:** `LangMap`-based system, `/en` and `/es` routes, fully decoupled content.
- **FOUC prevention:** Native dark/light theme system using `data-theme`.
- **Clean architecture:** Well-defined layers: `features`, `ui`, `content`, `scripts`, and `styles`.
- **Full typing:** Strict TypeScript for data, components, and scripts.
- **Tailwind 4.1:** Tokens, custom utilities, theme variants, and animations.

## 📁 Project Structure

```
src/
├── components/
│   ├── features/   # Layout UI (Layout, Navbar, Footer, ...)
│   ├── sections/   # Full sections (Hero, About, Contact, ...)
│   └── ui/         # Atomic components (Card, Button, Section)
├── content/        # Data and texts by language (100% TS)
│   ├── data/       # Profile, experience, showcase, services
│   ├── features/   # Multilanguage dictionaries for components
│   └── sections/   # ...
├── pages/          # SSG routing (/, /en, /es)
├── scripts/        # MobileMenu, ThemeSwitch, LangSwitch, Animations
└── styles/         # Tailwind, tokens, global animations
```

## 🧩 Architecture

### Minimal Clean Architecture

- **Atomic UI:** pure components.
- **Independent Features/Sections:** each section/layout encapsulates its design + props.
- **Decoupled content:** data and texts live outside components.
- **Minimal client scripts:** no frameworks; only DOM + scalable utilities.

## 🌍 Multilanguage System (No Dependencies)

- Typed dictionaries via `LangMap<T>`.
- Centralized control in `content/{data,features,sections}`.
- Extendable to dedicated routes: `/en`, `/es`, `/{lang}`.
- Clean props → UI completely isolated from language logic.

## 🎨 Tailwind 4.1 + FOUC-Free Theming

- Token system in `tokens.css`.
- Variants via Tailwind `dark:*` selector.
- `data-theme` on `<html>` applied before render to prevent flashes.
- Global animations and custom utilities.

## 🛠️ Installation

```bash
git clone https://github.com/bluware-dev/portfolio-astro.git
cd portfolio-astro
pnpm install
pnpm dev
```

## 🚀 Deployment

Fully compatible with:

- **Vercel** (CI/CD)
- Netlify

Includes sitemap, robots.txt, and full metadata.

## 🧪 Quality & Standards

- **Prettier:** consistent formatting with Astro + Tailwind plugins.
- **ESLint:** strict rules, import/order, strict TS, ignored args prefixed with `_`.
- **Documentation:** minimal JSDoc for consistency.

## 🧱 Extensibility

Architecture allows easy addition of:

- More languages
- GSAP/Motion
- Frameworks (e.g., React)
- ThreeJS (or R3F)
- New sections in `sections` / `features`
- New Tailwind themes
- API consumption

## 📄 License

This project is licensed under **[MIT](LICENSE)**.

---

Template ready to clone, extend, and deploy.
