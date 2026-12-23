//  content/data/services.ts

import type { LangMap } from '@/content/types';
import type { ServiceItem } from '@/content/types/schema';

export const servicesDataLangMap: LangMap<ServiceItem[]> = {
	es: [
		{
			title: 'Lenguajes y scripting',
			description: 'JavaScript, TypeScript, Python y Bash.',
		},
		{
			title: 'Desarrollo web',
			description:
				'Astro, React, Node.js, Express, HTML, CSS y Tailwind CSS.',
		},
		{
			title: 'Bases de datos y servicios',
			description: 'Firebase, Firestore y SQLite.',
		},
		{
			title: 'Testing',
			description: 'Pytest, Selenium y Requests.',
		},
		{
			title: 'Análisis de datos',
			description: 'Pandas, NumPy, Matplotlib, Seaborn y Plotly.',
		},
		{
			title: 'Sistemas y herramientas',
			description: 'Linux, Git, GitHub, Google Colab y Jupyter Notebook.',
		},
	],
	en: [
		{
			title: 'Languages and Scripting',
			description: 'JavaScript, TypeScript, Python, and Bash.',
		},
		{
			title: 'Web Development',
			description:
				'Astro, React, Node.js, Express, HTML, CSS, and Tailwind CSS.',
		},
		{
			title: 'Databases and Services',
			description: 'Firebase, Firestore, and SQLite.',
		},
		{
			title: 'Testing',
			description: 'Pytest, Selenium, and Requests.',
		},
		{
			title: 'Data Analytics',
			description: 'Pandas, NumPy, Matplotlib, Seaborn, and Plotly.',
		},
		{
			title: 'Systems and Tools',
			description:
				'Linux, Git, GitHub, Google Colab, and Jupyter Notebook.',
		},
	],
};
