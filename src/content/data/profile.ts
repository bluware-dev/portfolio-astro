// content/data/profile.ts

import type { LangMap } from '@/content/types';
import type { Profile } from '@/content/types/schema';

export const profileDataLangMap: LangMap<Profile> = {
	es: {
		name: 'Elian Jofré (Blu)',
		role: 'Desarrollador de Software',
		location: 'Buenos Aires, Argentina',
		description:
			'Desarrollo aplicaciones web y diseño de software modular. Trabajo con sistemas basados en Linux y automatización utilizando JavaScript, TypeScript, Python y Bash.',
		about: 'Desarrollo aplicaciones web y diseño de software modular. Trabajo con sistemas basados en Linux y automatización con JavaScript, TypeScript, Python y Bash. También enseño programación y pensamiento computacional.',
		website: 'https://bluware-astro.vercel.app',
	},
	en: {
		name: 'Elian Jofré (Blu)',
		role: 'Software Developer',
		location: 'Buenos Aires, Argentina',
		description:
			'I build web applications and design modular software. My work includes Linux-based systems and automation using JavaScript, TypeScript, Python, and Bash.',
		about: 'I build web applications and design modular software. My work includes Linux-based systems and automation using JavaScript, TypeScript, Python, and Bash. I also teach programming and computational thinking.',
		website: 'https://bluware-astro.vercel.app/en',
	},
};
