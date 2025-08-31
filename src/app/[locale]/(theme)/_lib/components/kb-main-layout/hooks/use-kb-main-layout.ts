import {useEffect, useMemo, useRef, useCallback} from 'react';
import {rem, useMatches} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {useCurrentUser} from '@providers/current-user-provider';
import {useUserPermissions} from '@/providers/user/user-permissions-provider';
import {IUserLoginData} from '@users/_lib/models/user-data.interface';
import {getMainSideNavLinks} from '@theme/_lib/components/kb-main-layout/utils/main-side-nav-links';
import type {IUseKbMainLayout} from '../models/layout.interface';
import classes from '@theme/_lib/components/kb-main-layout/styles/kb-main-layout.module.css';

/**
 * Custom hook to manage sticky layout for the main card and footer.
 * Handles dynamic maxHeight and sticky class toggling based on scroll/resize.
 * Uses strict typing and referential stability for performance.
 */
export const useKbMainLayout = ({
	isNavbarOpened
}: {
	isNavbarOpened: boolean;
}): IUseKbMainLayout => {
	const t = useTranslations('side_navigation');
	const {user} = useCurrentUser();
	const {permissions} = useUserPermissions();
	const subSideBarCardRef = useRef<HTMLDivElement>(null);
	const footerRef = useRef<HTMLElement>(null);
	const width = {base: 84, md: 380};
	const navbarOffset = useMatches({
		base: isNavbarOpened ? rem(width.base) : '0',
		md: rem(width.md)
	});

	const userData = useMemo(
		() => ({...user, permissions}) as IUserLoginData,
		[user, permissions]
	);

	const sideNavList = useMemo(
		() => getMainSideNavLinks({t, user: userData}),
		[t, userData]
	);

	const navbarConfiguration = useMemo(
		() => ({
			width,
			breakpoint: isNavbarOpened ? 'base' : 'md',
			collapsed: {mobile: !isNavbarOpened}
		}),
		[isNavbarOpened]
	);

	/**
	 * Flag to ensure updateLayout is only scheduled once per animation frame.
	 * Prevents redundant layout calculations and layout thrashing when many scroll/resize events fire rapidly.
	 */
	const isAnimationFrameScheduledRef = useRef(false);

	// Layout update logic, extracted for clarity and reuse
	const updateLayout = useCallback((): void => {
		const subSideBarCardElement = subSideBarCardRef.current;
		const footerElement = footerRef.current;
		if (!subSideBarCardElement || !footerElement) return;

		const footerDimensions = footerElement.getBoundingClientRect();
		const sidebarCardDimensions =
			subSideBarCardElement.getBoundingClientRect();

		let bottomOffset = 0;

		if (footerDimensions.top < window.innerHeight) {
			bottomOffset = Math.max(
				window.innerHeight - footerDimensions.top,
				0
			);
			subSideBarCardElement.style.maxHeight = `calc(${footerDimensions.top - sidebarCardDimensions.top}px - var(--mantine-spacing-md))`;
		} else {
			subSideBarCardElement.style.maxHeight = `${window.innerHeight - sidebarCardDimensions.top}px`;
		}

		subSideBarCardElement.style.setProperty(
			'--kb-sub-card-bottom',
			`${bottomOffset}px`
		);

		subSideBarCardElement.classList.toggle(
			classes.subItemsCardScrolled,
			window.scrollY > 0
		);
	}, []);

	// Scroll/resize event handler, throttled with requestAnimationFrame.
	const onScrollOrResize = useCallback(() => {
		if (!isAnimationFrameScheduledRef.current) {
			window.requestAnimationFrame(() => {
				updateLayout();
				isAnimationFrameScheduledRef.current = false;
			});
			isAnimationFrameScheduledRef.current = true;
		}
	}, []);

	useEffect(() => {
		window.addEventListener('scroll', onScrollOrResize);
		window.addEventListener('resize', onScrollOrResize);
		updateLayout();

		return () => {
			window.removeEventListener('scroll', onScrollOrResize);
			window.removeEventListener('resize', onScrollOrResize);
		};
	}, []);

	return {
		subSideBarCardRef,
		footerRef,
		sideNavList,
		navbarConfiguration,
		navbarOffset
	};
};
