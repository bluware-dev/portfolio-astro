# Blu Astro Portfolio Template

<div align="center">

[Versión en español](README.md)

**Portfolio template built with Astro, TypeScript, and Tailwind CSS.**

_Principles: modular architecture, strict typing, and performance._

---

[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Astro](https://img.shields.io/badge/Astro-5+-FF5D01?logo=astro)](https://astro.build/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-4.1-38B2AC?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

</div>

## Overview

A template based on **Astro SSG**, featuring a modular architecture, dependency-free multilingual support, and a light/dark theme system designed to prevent FOUC.

It can be used as a starting point for:

- Personal portfolios.
- Corporate websites.
- Projects requiring a modular Astro and TypeScript structure.

The repository provides an extensible foundation with clear separation between components, content, scripts, and styles.

## Key Features

- **Astro SSG and SEO:** metadata, JSON-LD, and Open Graph support.
- **Multilingual support:** `LangMap`-based system with `/en` and `/es` routes, without additional dependencies.
- **Theming:** light and dark themes using `data-theme`, applied before rendering to prevent FOUC.
- **Modular architecture:** separation of `features`, `ui`, `content`, `scripts`, and `styles`.
- **Strict TypeScript:** typed data, components, and scripts.
- **Tailwind CSS 4.1:** design tokens, custom utilities, theme variants, and animations.

## Project Structure

```text
src/
├── components/
│   ├── features/   # Layout components: Layout, Navbar, Footer
│   ├── sections/   # Page sections: Hero, About, Contact
│   └── ui/         # Reusable components: Card, Button, Section
├── content/
│   ├── data/       # Profile, experience, showcase, and services
│   ├── features/   # Multilingual dictionaries for components
│   └── sections/   # Multilingual section content
├── pages/          # Static routes and pages
├── scripts/        # Mobile menu, themes, language, and animations
└── styles/         # Tailwind, tokens, and global styles
```

## Architecture

The project separates presentation, content, and behavior into distinct responsibilities.

- **UI components:** reusable elements with well-defined responsibilities.
- **Features and Sections:** components encapsulating page structures and sections.
- **Decoupled content:** data and text defined outside visual components.
- **Client scripts:** functionality implemented with native browser APIs, without additional frameworks.

## Multilingual System

- Typed dictionaries through `LangMap<T>`.
- Content centralized in `content/data`, `content/features`, and `content/sections`.
- Dedicated routes for each language: `/en` and `/es`.
- Components remain independent of language selection logic.

## Tailwind CSS 4.1 and Theming

- Design tokens defined in `tokens.css`.
- Theme variants using Tailwind selectors.
- `data-theme` applied to `<html>` before rendering.
- Global animations and custom utilities.

## Installation

Requirements: Node.js and npm | pnpm | bun.

```bash
git clone https://github.com/bluware-dev/portfolio-astro.git
cd portfolio-astro
bun install
bun dev
```

## Deployment

Compatible with static deployment platforms such as:

- **Vercel**, with CI/CD integration.
- Netlify.

Includes a sitemap, `robots.txt`, and metadata for indexing and social media.

## Quality and Standards

- **Prettier:** consistent formatting through Astro and Tailwind CSS plugins.
- **ESLint:** static analysis rules, import ordering, and TypeScript configuration.
- **TypeScript:** strict mode.
- **JSDoc:** targeted documentation for functions and structures where needed.

## Extensibility

The structure supports the addition of:

- More languages.
- GSAP and other animation libraries.
- React components.
- Three.js or React Three Fiber.
- New sections and features.
- Theme variants and design tokens.
- External API integrations.

## License

Distributed under the **[MIT License](LICENSE)**.

---

<div align="center">

_Portfolio template built with Astro._

</div>
