// src/scripts/setup/mobile-menu.setup.ts

/**
 * @function setupMobileMenu
 * @description Inicializa el menú móvil con cierre por intención (click fuera),
 * control de A11y y bloqueo temporal de scroll.
 * @returns {void}
 */
export function setupMobileMenu(): void {
	const toggle = document.getElementById('menu-toggle');
	const menu = document.getElementById('mobile-menu');
	const body = document.documentElement;

	if (!toggle || !menu) return;

	const isOpen = (): boolean => menu.classList.contains('trigger');

	const openMenu = (): void => {
		menu.classList.add('trigger');
		body.classList.add('overflow-hidden'); // scroll lock
		toggle.setAttribute('aria-expanded', 'true');
	};

	const closeMenu = (): void => {
		menu.classList.remove('trigger');
		body.classList.remove('overflow-hidden');
		toggle.setAttribute('aria-expanded', 'false');
	};

	const toggleMenu = (e?: Event): void => {
		e?.stopPropagation();
		isOpen() ? closeMenu() : openMenu();
	};

	// Toggle button
	toggle.addEventListener('click', toggleMenu);

	// Click dentro del menú: cerrar por intención (cualquier elemento)
	menu.addEventListener('click', (e) => {
		e.stopPropagation();
		closeMenu();
	});

	// Click fuera del menú
	document.addEventListener('click', () => {
		if (isOpen()) closeMenu();
	});
}
