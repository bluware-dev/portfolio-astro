// content/sections/Showcase.ts

import type { LangMap } from '@/content/types';
import type { ShowcaseLang } from '@/content/types/schema';

export const showcaseLangMap: LangMap<ShowcaseLang> = {
	es: {
		title: 'Mi Trabajo',
		viewProject: 'Ver sitio o documentación',
		viewRepository: 'Ver Repositorio',
		noImage: 'Sin imagen disponible',
		technologiesLabel: 'Tecnologías utilizadas',
	},
	en: {
		title: 'Showcase',
		viewProject: 'Visit site or documentation',
		viewRepository: 'View Repository',
		noImage: 'No image available',
		technologiesLabel: 'Technologies used',
	},
};
