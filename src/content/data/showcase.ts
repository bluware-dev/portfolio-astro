// content/data/showcase.ts

import type { LangMap } from '@/content/types';
import type { ShowcaseItem } from '@/content/types/schema';

export const showcaseDataLangMap: LangMap<ShowcaseItem[]> = {
	es: [
		{
			id: 'blustore-api',
			title: 'Blustore API',
			summary:
				'API REST minimalista y modular para autenticación y gestión de productos.',
			description:
				'API REST desarrollada con Express.js y JavaScript. Utiliza Firebase Firestore como base de datos NoSQL y autenticación mediante JWT.',
			technologies: [
				'JavaScript',
				'Node.js',
				'Express.js',
				'Firebase',
				'Firestore',
				'JWT',
			],
			image: '/img/blustore-api.webp',
			projectUrl: 'https://blustore-api.vercel.app/docs',
			repositoryUrl: 'https://github.com/bluware-dev/blustore-api',
		},
		{
			id: 'minimal-notes-cli',
			title: 'Minimal Notes CLI',
			summary:
				'CLI en Python para gestionar notas con SQLite e integración con Google Gemini.',
			description:
				'CLI desarrollada en Python con Typer para la gestión de notas mediante SQLite e integración con la API de Google Gemini.',
			technologies: ['Python', 'Typer', 'SQLite', 'Google Gemini API'],
			image: '/img/minimal-notes.webp',
			repositoryUrl: 'https://github.com/uCoders-Devs/minimal-notes/',
		},
		{
			id: 'data-analysis',
			title: 'Data Analysis',
			summary:
				'Repositorio personal de estudio de análisis de datos con Python.',
			description:
				'Incluye notebooks y ejercicios prácticos de análisis exploratorio, manipulación y limpieza de datos, análisis estadístico y visualización.',
			technologies: [
				'Python',
				'NumPy',
				'Pandas',
				'Matplotlib',
				'Seaborn',
				'Plotly',
				'Jupyter Notebook',
				'Google Colab',
			],
			image: '/img/data-analysis.webp',
			repositoryUrl: 'https://github.com/bluware-dev/data-analysis',
		},
		{
			id: 'qa-automation-testing',
			title: 'QA Automation Testing',
			summary:
				'Framework de automatización de pruebas UI y API desarrollado con Python y Pytest.',
			description:
				'Utiliza Selenium WebDriver y Requests, implementa Page Object Model, parametrización de datos y generación de reportes HTML.',
			technologies: [
				'Python',
				'Pytest',
				'Selenium WebDriver',
				'Requests',
				'Page Object Model',
				'pytest-html',
			],
			image: '/img/automation-qa.webp',
			repositoryUrl:
				'https://github.com/bluware-dev/proyecto-final-automation-testing',
		},
		{
			id: 'fakestore-cli',
			title: 'FakeStore CLI',
			summary:
				'CLI minimalista en JavaScript para interactuar con la API pública FakeStoreAPI.',
			description:
				'Desarrollada con Node.js y argumentos de línea de comandos.',
			technologies: ['JavaScript', 'Node.js', 'CLI', 'FakeStoreAPI'],
			image: '/img/fakestore-cli.webp',
			repositoryUrl: 'https://github.com/bluware-dev/fakestore-cli',
		},
		{
			id: 'portfolio-astro',
			title: 'Portfolio Astro',
			summary:
				'Portfolio profesional desarrollado con Astro y TypeScript.',
			description:
				'Cuenta con arquitectura modular, internacionalización y temas claro y oscuro.',
			technologies: ['Astro', 'TypeScript', 'Tailwind CSS'],
			projectUrl: 'https://bluware-astro.vercel.app',
			repositoryUrl: 'https://github.com/bluware-dev/portfolio-astro',
		},
		{
			id: 'portfolio-react',
			title: 'Portfolio React',
			summary:
				'Primera versión de mi portfolio personal, desarrollada con React.',
			description:
				'Proyecto histórico de exploración de interfaces web, Tailwind CSS y arquitecturas modulares.',
			technologies: [
				'React',
				'React Router DOM',
				'Vite',
				'Tailwind CSS',
				'JavaScript',
			],
			image: '/img/portfolio-react.webp',
			projectUrl: 'https://bluware.vercel.app',
			repositoryUrl: 'https://github.com/bluware-dev/portfolio',
		},
	],

	en: [
		{
			id: 'blustore-api',
			title: 'Blustore API',
			summary:
				'A minimal, modular REST API for authentication and product management.',
			description:
				'A REST API built with Express.js and JavaScript. It uses Firebase Firestore as its NoSQL database and JWT for authentication.',
			technologies: [
				'JavaScript',
				'Node.js',
				'Express.js',
				'Firebase',
				'Firestore',
				'JWT',
			],
			image: '/img/blustore-api.webp',
			projectUrl: 'https://blustore-api.vercel.app/docs',
			repositoryUrl: 'https://github.com/bluware-dev/blustore-api',
		},
		{
			id: 'minimal-notes-cli',
			title: 'Minimal Notes CLI',
			summary:
				'A Python CLI for managing notes with SQLite and Google Gemini integration.',
			description:
				'A Python CLI built with Typer to manage notes in SQLite and integrate with the Google Gemini API.',
			technologies: ['Python', 'Typer', 'SQLite', 'Google Gemini API'],
			image: '/img/minimal-notes.webp',
			repositoryUrl: 'https://github.com/uCoders-Devs/minimal-notes/',
		},
		{
			id: 'data-analysis',
			title: 'Data Analysis',
			summary: 'Personal study repository for data analysis with Python.',
			description:
				'Includes notebooks and practical exercises in exploratory analysis, data manipulation and cleaning, statistical analysis, and visualization.',
			technologies: [
				'Python',
				'NumPy',
				'Pandas',
				'Matplotlib',
				'Seaborn',
				'Plotly',
				'Jupyter Notebook',
				'Google Colab',
			],
			image: '/img/data-analysis.webp',
			repositoryUrl: 'https://github.com/bluware-dev/data-analysis',
		},
		{
			id: 'qa-automation-testing',
			title: 'QA Automation Testing',
			summary:
				'Python and Pytest framework for UI and API test automation.',
			description:
				'Uses Selenium WebDriver and Requests, with the Page Object Model, data parameterization, and HTML report generation.',
			technologies: [
				'Python',
				'Pytest',
				'Selenium WebDriver',
				'Requests',
				'Page Object Model',
				'pytest-html',
			],
			image: '/img/automation-qa.webp',
			repositoryUrl:
				'https://github.com/bluware-dev/proyecto-final-automation-testing',
		},
		{
			id: 'fakestore-cli',
			title: 'FakeStore CLI',
			summary:
				'A minimal JavaScript CLI for interacting with the public FakeStoreAPI.',
			description: 'Built with Node.js and command-line arguments.',
			technologies: ['JavaScript', 'Node.js', 'CLI', 'FakeStoreAPI'],
			image: '/img/fakestore-cli.webp',
			repositoryUrl: 'https://github.com/bluware-dev/fakestore-cli',
		},
		{
			id: 'portfolio-react',
			title: 'Portfolio React',
			summary:
				'The first version of my personal portfolio, built with React.',
			description:
				'A historical project exploring web interfaces, Tailwind CSS, and modular architectures.',
			technologies: [
				'React',
				'React Router DOM',
				'Vite',
				'Tailwind CSS',
				'JavaScript',
			],
			image: '/img/portfolio-react.webp',
			projectUrl: 'https://bluware.vercel.app',
			repositoryUrl: 'https://github.com/bluware-dev/portfolio',
		},
	],
};
