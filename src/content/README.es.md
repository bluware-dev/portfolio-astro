# Gestión de contenido multilenguaje

> Arquitectura modular y escalable para contenido multilenguaje. Espeja la estructura de `components/` separando datos (`data/`), configuración de vistas (`sections/`) e interfaces (`features/`).

## Estructura

```sh
src/content/
├── data/
│   ├── profile.ts          # Perfiles, datos estáticos
│   ├── services.ts         # Servicios ofrecidos
│   ├── showcase.ts         # Proyectos/portafolio
│   ├── experience.ts       # Experiencia profesional
│   ├── socials.ts          # Redes sociales
│   └── index.ts
├── sections/               # Etiquetas y textos de secciones
│   ├── About.ts
│   ├── Contact.ts
│   ├── Experience.ts
│   ├── Hero.ts
│   ├── Services.ts
│   ├── Showcase.ts
│   └── index.ts
├── features/               # Textos de componentes reutilizables
│   ├── Navbar.ts
│   ├── Footer.ts
│   └── index.ts
├── types/
│   ├── lang.ts             # Interfaz LangMap<T>
│   ├── schema.ts           # Tipos de datos y secciones
│   └── index.ts
└── index.ts                # Export único: content
```

## Convención de nombres

- **`*DataLangMap`** → Datos multilenguaje (`servicesDataLangMap`)
- **`*LangMap`** → Textos/etiquetas de secciones o features (`heroLangMap`, `navbarLangMap`)
- **`content[lang]`** → Acceso único al contenido desestructurado

## Flujo de datos

```
App.astro
  ↓
import { content } from '@/content'
  ↓
content[lang] → { profile, features, sections, data }
  ↓
Pasar props a componentes
```

## Uso en componentes

**App.astro:**

```astro
---
import { content } from '@/content';

const { lang } = Astro.props;
const { features, sections, data } = content[lang];
---

<Layout navbar={features.navbar} footer={features.footer}>
	<Hero hero={sections.hero} />
	<Services lang={sections.services} services={data.services} />
</Layout>
```

**Component.astro:**

```astro
---
import type { HeroLang } from '@/content/types';

interface Props {
	hero: HeroLang;
}

const { hero }: Props = Astro.props;
---

<h1 set:html={hero.title} />
<p>{hero.description}</p>
```

## Principios

- **DRY**: Un único export `content` elimina importes redundantes
- **Escalable**: Agregar idiomas solo requiere completar `content/es` o `content/en`
- **Tipado**: TypeScript garantiza consistencia mediante `LangMap<T>`
- **Desacoplado**: Datos separados de presentación, componentes ignorantes del multilenguaje

## Agregar un idioma

1. Crea `content/<lang>/data/{profile,services,showcase,experience}.ts`
2. Crea `content/<lang>/sections/{Hero,About,Services,Experience,Showcase,Contact}.ts`
3. Crea `content/<lang>/features/{Navbar,Footer}.ts`
4. Agrega las claves al objeto `content` en `content/index.ts`
5. Espeja la estructura de `content[es]` y `content[en]`

**Sin duplicar archivos, sin romper imports, sin boilerplate.**
