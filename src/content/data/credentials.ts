import type { LangMap } from '@/content/types';
import type { CredentialItem } from '@/content/types/schema';

export const credentialDataLangMap: LangMap<CredentialItem[]> = {
	es: [
		{
			id: 'web-development-nodejs',
			title: 'Talento Tech | Desarrollo de Aplicaciones Web - Node.js',
			issuer: 'Ministerio de Educación de la Ciudad Autónoma de Buenos Aires',
			description:
				'Trayecto formativo en desarrollo web que integra programación, frontend y backend. Aprobé los cuatro cursos, sus evaluaciones y proyectos integradores.',
			competencies: [
				'Python',
				'HTML, CSS y JavaScript',
				'React y aplicaciones SPA',
				'Node.js y Express para APIs REST',
				'Gestión de datos y autenticación',
				'Integración frontend/backend',
				'Despliegue de aplicaciones web',
			],
			image: 'https://openbadgefactory.com/obv3/images/badge/550ec8ad0b41743044ad941583674d1561e22da6da79f650cf5de09ed629d344',
			credentialUrl:
				'https://openbadgefactory.com/obv3/credentials/b4352abaa5c9d254927a1af01486f516b2bb39c4.html',
		},
		{
			id: 'data-analytics-python',
			title: 'Talento Tech | Data Analytics con Python',
			issuer: 'Ministerio de Educación de la Ciudad Autónoma de Buenos Aires',
			description:
				'Formación en análisis de datos con Python para manipular, explorar, interpretar y visualizar datos.',
			competencies: [
				'Estadística descriptiva',
				'Análisis exploratorio de datos (EDA)',
				'Manipulación con Pandas y NumPy',
				'Visualización con Matplotlib y Seaborn',
				'Integración y limpieza de datos',
				'Identificación de patrones y tendencias',
				'Creación de reportes y dashboards',
			],
			image: 'https://openbadgefactory.com/obv3/images/badge/b5a283327b65ded09bc105127e87fcb5c679c6aec18bfb0b535039a0323d7e3c',
			credentialUrl:
				'https://openbadgefactory.com/obv3/credentials/ffa0e2f347d290f77f33016202d17c7596700a04.html',
		},
		{
			id: 'qa-automation',
			title: 'Talento Tech | Automatización QA',
			issuer: 'Talento Tech',
			description:
				'Cursada y evaluaciones completadas y aprobadas. La insignia todavía no fue emitida.',
			competencies: [],
			status: 'Aprobado | Insignia pendiente de emisión',
		},
		{
			id: 'figma',
			title: 'Talento Tech | Figma',
			issuer: 'Ministerio de Educación de la Ciudad Autónoma de Buenos Aires',
			description:
				'Formación introductoria en diseño colaborativo de interfaces con Figma, sistemas de diseño y componentes reutilizables.',
			competencies: [
				'Atomic Design',
				'Auto Layout',
				'Creación de componentes',
				'Componentes maestros y variantes',
				'Organización de sistemas de diseño',
				'Jerarquía visual',
				'Prototipado de interacciones',
				'Organización de archivos',
			],
			image: 'https://openbadgefactory.com/obv3/images/badge/0ffb9ba03bdb3caa07c08c1f6170ad4fb00b6d8d2441fea098952d0d028132f2',
			credentialUrl:
				'https://openbadgefactory.com/obv3/credentials/ffa0e2f347d290f77f33016202d17c7596700a04.html',
		},
	],
	en: [
		{
			id: 'web-development-nodejs',
			title: 'Talento Tech | Web Application Development - Node.js',
			issuer: 'Ministry of Education of the Autonomous City of Buenos Aires',
			description:
				'A web development program covering programming, frontend, and backend. Completed and passed all four courses, assessments, and capstone projects.',
			competencies: [
				'Python',
				'HTML, CSS, and JavaScript',
				'React and SPA development',
				'Node.js and Express REST APIs',
				'Data management and authentication',
				'Frontend/backend integration',
				'Web application deployment',
			],
			image: 'https://openbadgefactory.com/obv3/images/badge/550ec8ad0b41743044ad941583674d1561e22da6da79f650cf5de09ed629d344',
			credentialUrl:
				'https://openbadgefactory.com/obv3/credentials/b4352abaa5c9d254927a1af01486f516b2bb39c4.html',
		},
		{
			id: 'data-analytics-python',
			title: 'Talento Tech | Data Analytics with Python',
			issuer: 'Ministry of Education of the Autonomous City of Buenos Aires',
			description:
				'Python data analytics training focused on data manipulation, exploration, interpretation, and visualization.',
			competencies: [
				'Descriptive statistics',
				'Exploratory data analysis (EDA)',
				'Data manipulation with Pandas and NumPy',
				'Visualization with Matplotlib and Seaborn',
				'Data integration and cleaning',
				'Identifying patterns and trends',
				'Reports and dashboards',
			],
			image: 'https://openbadgefactory.com/obv3/images/badge/b5a283327b65ded09bc105127e87fcb5c679c6aec18bfb0b535039a0323d7e3c',
			credentialUrl:
				'https://openbadgefactory.com/obv3/credentials/ffa0e2f347d290f77f33016202d17c7596700a04.html',
		},
		{
			id: 'qa-automation',
			title: 'Talento Tech | QA Automation',
			issuer: 'Talento Tech',
			description:
				'Coursework and assessments completed and passed. The badge has not yet been issued.',
			competencies: [],
			status: 'Passed | Badge pending issuance',
		},
		{
			id: 'figma',
			title: 'Talento Tech | Figma',
			issuer: 'Ministry of Education of the Autonomous City of Buenos Aires',
			description:
				'Introductory training in collaborative interface design with Figma, using design systems and reusable components.',
			competencies: [
				'Atomic Design',
				'Auto Layout',
				'Component creation',
				'Master components and variants',
				'Design system organization',
				'Visual hierarchy',
				'Interaction prototyping',
				'Professional file organization',
			],
			image: 'https://openbadgefactory.com/obv3/images/badge/0ffb9ba03bdb3caa07c08c1f6170ad4fb00b6d8d2441fea098952d0d028132f2',
			credentialUrl:
				'https://openbadgefactory.com/obv3/credentials/ffa0e2f347d290f77f33016202d17c7596700a04.html',
		},
	],
};
