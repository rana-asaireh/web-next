import {useEffect, useRef, useCallback} from 'react';
import type {IUseKbMainLayout} from '../models/layout.interface';
import classes from '@theme/_lib/components/kb-main-layout/styles/kb-main-layout.module.css';

/**
 * Custom hook to manage sticky layout for the main card and footer.
 * Handles dynamic maxHeight and sticky class toggling based on scroll/resize.
 * Uses strict typing and referential stability for performance.
 */
export const useKbMainLayout = (): IUseKbMainLayout => {
	const cardRef = useRef<HTMLDivElement>(null);
	const footerRef = useRef<HTMLElement>(null);

	/**
	 * Flag to ensure updateLayout is only scheduled once per animation frame.
	 * Prevents redundant layout calculations and layout thrashing when many scroll/resize events fire rapidly.
	 */
	const isAnimationFrameScheduledRef = useRef(false);

	// Layout update logic, extracted for clarity and reuse
	const updateLayout = useCallback((): void => {
		const cardElement = cardRef.current;
		const footerElement = footerRef.current;
		if (!cardElement || !footerElement) return;

		const footerRect = footerElement.getBoundingClientRect();
		const cardRect = cardElement.getBoundingClientRect();

		let bottomOffset = 0;

		if (footerRect.top < window.innerHeight) {
			bottomOffset = Math.max(window.innerHeight - footerRect.top, 0);
			cardElement.style.maxHeight = `calc(${footerRect.top - cardRect.top}px - var(--mantine-spacing-md))`;
		} else {
			cardElement.style.maxHeight = `${window.innerHeight - cardRect.top}px`;
		}

		cardElement.style.setProperty(
			'--kb-sub-card-bottom',
			`${bottomOffset}px`
		);

		cardElement.classList.toggle(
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
	}, [updateLayout]);

	useEffect(() => {
		window.addEventListener('scroll', onScrollOrResize);
		window.addEventListener('resize', onScrollOrResize);
		updateLayout();

		return () => {
			window.removeEventListener('scroll', onScrollOrResize);
			window.removeEventListener('resize', onScrollOrResize);
		};
	}, [onScrollOrResize, updateLayout]);

	return {cardRef, footerRef};
};
