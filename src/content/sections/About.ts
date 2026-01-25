// content/sections/About.ts

import { profileDataLangMap } from '@/content/data/profile';
import type { LangMap } from '@/content/types';
import type { AboutLang } from '@/content/types/schema';

export const aboutLangMap: LangMap<AboutLang> = {
	es: {
		title: 'Sobre Mí',
		description: profileDataLangMap.es.about,
	},
	en: {
		title: 'About Me',
		description: profileDataLangMap.en.about,
	},
};
