# Multi-language content management

> Modular and scalable architecture for multi-language content. Mirrors `components/` structure by separating data (`data/`), view configuration (`sections/`), and interfaces (`features/`).

## Structure

```sh
src/content/
├── data/
│   ├── profile.ts          # Profiles, static data
│   ├── services.ts         # Services offered
│   ├── showcase.ts         # Projects/portfolio
│   ├── experience.ts       # Professional experience
│   ├── socials.ts          # Social networks
│   └── index.ts
├── sections/               # Labels and section text
│   ├── About.ts
│   ├── Contact.ts
│   ├── Experience.ts
│   ├── Hero.ts
│   ├── Services.ts
│   ├── Showcase.ts
│   └── index.ts
├── features/               # Reusable component text
│   ├── Navbar.ts
│   ├── Footer.ts
│   └── index.ts
├── types/
│   ├── lang.ts             # LangMap<T> interface
│   ├── schema.ts           # Data and section types
│   └── index.ts
└── index.ts                # Single export: content
```

## Naming convention

- **`*DataLangMap`** → Multi-language data (`servicesDataLangMap`)
- **`*LangMap`** → Section or feature text/labels (`heroLangMap`, `navbarLangMap`)
- **`content[lang]`** → Single access point to destructured content

## Data flow

```
App.astro
  ↓
import { content } from '@/content'
  ↓
content[lang] → { profile, features, sections, data }
  ↓
Pass props to components
```

## Component usage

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

## Principles

- **DRY**: Single `content` export eliminates redundant imports
- **Scalable**: Adding languages requires only filling `content/es` or `content/en`
- **Typed**: TypeScript ensures consistency via `LangMap<T>`
- **Decoupled**: Data separated from presentation, components language-agnostic

## Adding a language

1. Create `content/<lang>/data/{profile,services,showcase,experience}.ts`
2. Create `content/<lang>/sections/{Hero,About,Services,Experience,Showcase,Contact}.ts`
3. Create `content/<lang>/features/{Navbar,Footer}.ts`
4. Add keys to `content` object in `content/index.ts`
5. Mirror structure from `content[es]` and `content[en]`

**No file duplication, no broken imports, no boilerplate.**
