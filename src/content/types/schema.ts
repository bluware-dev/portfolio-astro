// content/types/schema.ts

export interface Profile {
	name: string;
	role: string;
	location: string;
	description: string;
	about: string;
	website: string;
}

export interface SocialItem {
	platform: string;
	label: string;
	url: string;
}

export interface ShowcaseItem {
	title: string;
	about?: string;
	image?: string;
	projectUrl?: string;
	repositoryUrl?: string;
}

export interface ServiceItem {
	title: string;
	description: string;
}

export interface ExperienceItem {
	title: string;
	description: string;
}

export interface AboutLang {
	title: string;
	description: string;
}

export interface ContactLang {
	title: string;
}

export interface ExperienceLang {
	title: string;
}

export interface FooterLang {
	title: string;
	description?: string;
}

export interface HeroLang {
	title: string;
	subtitle: string;
	description: string;
	more: string;
}

export interface NavbarLang {
	name: string;
	href: string;
}

export interface ServicesLang {
	title: string;
}

export interface ShowcaseLang {
	title: string;
	viewProject: string;
	viewRepository: string;
	noImage: string;
}
