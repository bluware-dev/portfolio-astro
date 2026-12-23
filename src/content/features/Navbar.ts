// content/features/Navbar.ts

import type { LangMap } from '@/content/types';
import type { NavbarLang } from '@/content/types/schema';

export const navbarLangMap: LangMap<NavbarLang[]> = {
	es: [
		{ name: 'Inicio', href: '#hero' },
		{ name: 'Sobre mí', href: '#about' },
		{ name: 'Tecnologías', href: '#services' },
		{ name: 'Experiencia y formación', href: '#experience' },
		{ name: 'Mi Trabajo', href: '#showcase' },
		{ name: 'Contacto', href: '#contact' },
	],
	en: [
		{ name: 'Home', href: '#hero' },
		{ name: 'About', href: '#about' },
		{ name: 'Technical Skills', href: '#services' },
		{ name: 'Experience & Education', href: '#experience' },
		{ name: 'Showcase', href: '#showcase' },
		{ name: 'Contact', href: '#contact' },
	],
};
