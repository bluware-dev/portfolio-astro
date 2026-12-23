// content/index.ts

import {
	socials,
	profileDataLangMap,
	experienceDataLangMap,
	servicesDataLangMap,
	showcaseDataLangMap,
	credentialDataLangMap,
} from '@/content/data';
import { navbarLangMap, footerLangMap } from '@/content/features';
import {
	heroLangMap,
	aboutLangMap,
	experienceLangMap,
	servicesLangMap,
	showcaseLangMap,
	contactLangMap,
} from '@/content/sections';
import type { LangMap } from '@/content/types';

interface ContentLang {
	features: {
		navbar: (typeof navbarLangMap)[string];
		footer: (typeof footerLangMap)[string];
	};
	sections: {
		hero: (typeof heroLangMap)[string];
		about: (typeof aboutLangMap)[string];
		services: (typeof servicesLangMap)[string];
		experience: (typeof experienceLangMap)[string];
		showcase: (typeof showcaseLangMap)[string];
		contact: (typeof contactLangMap)[string];
	};
	data: {
		profile: (typeof profileDataLangMap)[string];
		services: (typeof servicesDataLangMap)[string];
		showcase: (typeof showcaseDataLangMap)[string];
		credentials: (typeof credentialDataLangMap)[string];
		experience: (typeof experienceDataLangMap)[string];
		socials: typeof socials;
	};
}

export const content: LangMap<ContentLang> = {
	es: {
		features: {
			navbar: navbarLangMap.es,
			footer: footerLangMap.es,
		},
		sections: {
			hero: heroLangMap.es,
			about: aboutLangMap.es,
			services: servicesLangMap.es,
			experience: experienceLangMap.es,
			showcase: showcaseLangMap.es,
			contact: contactLangMap.es,
		},
		data: {
			profile: profileDataLangMap.es,
			services: servicesDataLangMap.es,
			showcase: showcaseDataLangMap.es,
			credentials: credentialDataLangMap.es,
			experience: experienceDataLangMap.es,
			socials,
		},
	},
	en: {
		features: {
			navbar: navbarLangMap.en,
			footer: footerLangMap.en,
		},
		sections: {
			hero: heroLangMap.en,
			about: aboutLangMap.en,
			services: servicesLangMap.en,
			experience: experienceLangMap.en,
			showcase: showcaseLangMap.en,
			contact: contactLangMap.en,
		},
		data: {
			profile: profileDataLangMap.en,
			services: servicesDataLangMap.en,
			showcase: showcaseDataLangMap.en,
			credentials: credentialDataLangMap.en,
			experience: experienceDataLangMap.en,
			socials,
		},
	},
};
