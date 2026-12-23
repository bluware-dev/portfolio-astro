# Blu Astro Portfolio Template

<div align="center">

[English Version](README.en.md)

**Plantilla de portfolio desarrollada con Astro, TypeScript y Tailwind CSS.**

_Principios: arquitectura modular, tipado estricto y rendimiento._

---

[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Astro](https://img.shields.io/badge/Astro-5+-FF5D01?logo=astro)](https://astro.build/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-4.1-38B2AC?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

</div>

## Visión general

Plantilla basada en **Astro SSG**, con arquitectura modular, soporte multilenguaje sin dependencias externas y un sistema de temas claro/oscuro que evita FOUC.

Puede utilizarse como base para:

- Portfolios personales.
- Sitios web corporativos.
- Proyectos que requieran una estructura modular con Astro y TypeScript.

El repositorio funciona como un punto de partida extensible, con separación entre componentes, contenido, scripts y estilos.

## Características principales

- **Astro SSG y SEO:** metadatos, JSON-LD y Open Graph.
- **Multilenguaje:** sistema basado en `LangMap`, con rutas `/es` y `/en`, sin dependencias adicionales.
- **Theming:** temas claro y oscuro mediante `data-theme`, aplicados antes del renderizado para evitar FOUC.
- **Arquitectura modular:** separación de `features`, `ui`, `content`, `scripts` y `styles`.
- **TypeScript estricto:** tipado de datos, componentes y scripts.
- **Tailwind CSS 4.1:** tokens, utilidades personalizadas, variantes de tema y animaciones.

## Estructura del proyecto

```text
src/
├── components/
│   ├── features/   # Componentes de estructura: Layout, Navbar, Footer
│   ├── sections/   # Secciones de página: Hero, About, Contact
│   └── ui/         # Componentes reutilizables: Card, Button, Section
├── content/
│   ├── data/       # Perfil, experiencia, showcase y servicios
│   ├── features/   # Diccionarios multilenguaje para componentes
│   └── sections/   # Contenido multilenguaje de secciones
├── pages/          # Rutas y páginas estáticas
├── scripts/        # Menú móvil, temas, idioma y animaciones
└── styles/         # Tailwind, tokens y estilos globales
```

## Arquitectura

La organización del proyecto separa las responsabilidades de presentación, contenido y comportamiento.

- **Componentes UI:** elementos reutilizables con responsabilidades acotadas.
- **Features y Sections:** componentes que encapsulan estructuras y secciones de página.
- **Contenido desacoplado:** datos y textos definidos fuera de los componentes visuales.
- **Scripts de cliente:** funcionalidades implementadas con APIs nativas del navegador, sin incorporar frameworks adicionales.

## Sistema multilenguaje

- Diccionarios tipados mediante `LangMap<T>`.
- Contenido centralizado en `content/data`, `content/features` y `content/sections`.
- Rutas independientes para cada idioma: `/es` y `/en`.
- Componentes desacoplados de la lógica de selección de idioma.

## Tailwind CSS 4.1 y theming

- Sistema de tokens definido en `tokens.css`.
- Variantes de tema mediante selectores de Tailwind.
- Atributo `data-theme` aplicado sobre `<html>` antes del renderizado.
- Animaciones globales y utilidades personalizadas.

## Instalación

Requisitos: Node.js y npm | pnpm | bun.

```bash
git clone https://github.com/bluware-dev/portfolio-astro.git
cd portfolio-astro
bun install
bun dev
```

## Despliegue

Compatible con plataformas de despliegue estático como:

- **Vercel**, con integración CI/CD.
- Netlify.

Incluye sitemap, `robots.txt` y metadatos para indexación y redes sociales.

## Calidad y estándares

- **Prettier:** formato consistente mediante plugins para Astro y Tailwind CSS.
- **ESLint:** reglas de análisis estático, orden de imports y configuración para TypeScript.
- **TypeScript:** modo estricto.
- **JSDoc:** documentación puntual para funciones y estructuras que lo requieren.

## Extensibilidad

La estructura permite incorporar:

- Nuevos idiomas.
- GSAP u otras bibliotecas de animación.
- Componentes React.
- Three.js o React Three Fiber.
- Nuevas secciones y funcionalidades.
- Variantes de temas y tokens.
- Integraciones con APIs externas.

## Licencia

Distribuido bajo la licencia **[MIT](LICENSE)**.

---

<div align="center">

_Plantilla de portfolio desarrollada con Astro._

</div>
