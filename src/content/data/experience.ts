// content/data/experience.ts

import type { LangMap } from '@/content/types';
import type { ExperienceItem } from '@/content/types/schema';

export const experienceDataLangMap: LangMap<ExperienceItem[]> = {
	es: [
		{
			title: 'Desarrollador de Software | Consultora Privada de Desarrollo de Software | 2025',
			description:
				'Desarrollo de aplicaciones web para clientes con JavaScript y TypeScript. Diseño de arquitecturas modulares, documentación técnica y despliegue de proyectos, en colaboración con clientes y equipos de desarrollo.',
		},
		{
			title: 'Tutor Extracurricular de Pensamiento Computacional | UBA XXI | 2024–2025',
			description:
				'Enseñanza de programación y algoritmos con Python. Diseño de ejercicios prácticos y material didáctico; acompañamiento en resolución de problemas, estructuras de datos y pensamiento lógico.',
		},
		{
			title: 'Formación autodidacta',
			description:
				'Estudio independiente de arquitectura de software, sistemas operativos, Linux, DevOps, Git y GitHub.',
		},
	],

	en: [
		{
			title: 'Software Developer | Private Software Development Consultancy | 2025',
			description:
				'Built web applications for clients using JavaScript and TypeScript. Designed modular architectures, documented technical decisions, and deployed projects in collaboration with clients and development teams.',
		},
		{
			title: 'Extracurricular Computational Thinking Tutor | UBA XXI | 2024–2025',
			description:
				'Taught programming and algorithms with Python. Designed practical exercises and learning materials, and supported students with problem-solving, data structures, and logical reasoning.',
		},
		{
			title: 'Independent Study',
			description:
				'Independent study in software architecture, operating systems, Linux, DevOps, Git, and GitHub.',
		},
	],
};
