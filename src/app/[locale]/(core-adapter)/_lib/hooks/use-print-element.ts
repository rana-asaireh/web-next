'use client';

import {RefObject} from 'react';

/**
 * Options for configuring the print element hook behavior.
 */
interface IUsePrintElementOptions {
	/** React ref pointing to the DOM element that should be printed */
	contentRef: RefObject<HTMLElement>;
	/** Optional CSS class name to apply to the body element during printing (e.g., 'bg-white' for white background) */
	bodyPrintClassName?: string;
	/** CSS class name used to hide elements during print. Default: 'hide-on-print' */
	hideOnPrintClassName?: string;
	/** CSS class name used to show the print container. Default: 'print-only' */
	printOnlyClassName?: string;
	/** Delay in milliseconds before cleaning up DOM changes after print dialog closes. Default: 100ms */
	cleanupDelayMs?: number;
}

/**
 * Hook to print a specific DOM element while temporarily hiding the rest of the page.
 *
 * How it works:
 * 1. Clones the target element (deep clone to preserve nested content)
 * 2. Creates a print container with the specified class
 * 3. Applies a CSS class to body (if provided) to style the printed page
 * 4. Hides all existing body children by adding a hide-on-print class
 * 5. Appends the cloned content to body (visible only in print)
 * 6. Triggers the native browser print dialog
 * 7. After a delay, restores the original DOM state (removes classes, container, etc.)
 *
 * @returns Object containing a `handlePrint` function that initiates the print process
 */
export const usePrintElement = ({
	contentRef,
	bodyPrintClassName,
	hideOnPrintClassName = 'hide-on-print',
	printOnlyClassName = 'print-only',
	cleanupDelayMs = 100
}: IUsePrintElementOptions): {handlePrint: () => void} => {
	const handlePrint = () => {
		// Server-side rendering guard: ensure we're in a browser environment
		// since window and document are only available client-side
		if (typeof window === 'undefined' || typeof document === 'undefined') {
			return;
		}

		// Get the actual DOM element from the React ref
		// This is the element the user wants to print
		const targetElement = contentRef.current;
		if (!targetElement) return;

		// Deep clone the target element and all its children
		// The 'true' parameter ensures all nested elements, text nodes, and attributes are copied
		// This creates a snapshot that we can manipulate without affecting the original
		const printContent = targetElement.cloneNode(true) as HTMLElement | null;
		if (!printContent) return;

		// Create a container div that will hold the cloned content
		// This container will be shown only during printing (via CSS media query)
		const printContainer = document.createElement('div');
		// Apply the print-only class so it's hidden on screen but visible in print
		printContainer.className = printOnlyClassName;
		// Attach the cloned content to the container
		printContainer.appendChild(printContent);

		// Save the current body className so we can restore it later
		// This preserves any existing classes on the body element
		const oldBodyClass = document.body.className;
		// Optionally apply a class to the body during printing
		// Common use case: set 'bg-white' to ensure white background in print
		if (bodyPrintClassName) {
			document.body.className = bodyPrintClassName;
		}

		// Find all direct children of the body element
		// This includes all main content, headers, footers, modals, etc.
		const allBodyElements = document.querySelectorAll('body > *');
		// Loop through each body child and add the hide-on-print class
		// This hides them in print media queries (via CSS) so only our cloned content shows
		allBodyElements.forEach((elem) => {
			if (elem instanceof HTMLElement) {
				// Append the hide-on-print class to existing classes (don't replace them)
				// trim() removes any extra whitespace
				elem.className = `${elem.className} ${hideOnPrintClassName}`.trim();
			}
		});

		// Append the print container (with cloned content) to the body
		// At this point:
		// - Original body children are hidden (via hide-on-print class)
		// - Only our cloned content is visible in print mode
		document.body.appendChild(printContainer);

		// Trigger the browser's native print dialog
		// This is asynchronous - the dialog may take time to appear/close
		window.print();

		// Cleanup phase: restore the DOM to its original state
		// We use setTimeout because window.print() is async and we need to wait
		// for the print dialog to close before cleaning up
		setTimeout(() => {
			// Restore the original body className (before we modified it)
			document.body.className = oldBodyClass;
			// Remove the print container from the DOM completely
			printContainer.remove();
			// Loop through all body children again to remove the hide-on-print class
			allBodyElements.forEach((elem) => {
				if (elem instanceof HTMLElement) {
					// Remove the hide-on-print class from the className string
					elem.className = elem.className
						.replace(hideOnPrintClassName, '') // Remove the class name
						.replace(/\s+/g, ' ') // Replace multiple spaces with single space
						.trim(); // Remove leading/trailing whitespace
				}
			});
		}, cleanupDelayMs);
	};

	return {handlePrint};
};
