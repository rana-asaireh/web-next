import {DEFAULT_BORDER_COLOR} from '@core-adapter/_lib/components/kstepper-tabs2/constant/stepper-tab';
import {ArrowStyles, TabStyles} from '@core-adapter/_lib/components/kstepper-tabs2/model/kb-stepper-tabs.interface';

/**
 * Generates CSS styles for a stepper tab item.
 *
 * Creates border styles and border-radius based on the tab's position and active state.
 * Active tabs use the custom background color for borders, while inactive tabs use the default border color.
 *
 * @param {boolean} isActive - Whether the tab is currently active/selected
 * @param {boolean} isLast - Whether this is the last tab in the stepper
 * @param {boolean} isFirst - Whether this is the first tab in the stepper
 * @param {string} [activeBackgroundColor] - Custom border color for active state
 * @param {boolean} [isMediumScreen] - Whether the screen is medium size (vertical layout)
 * @returns {TabStyles} CSS style object with position, border, and border-radius properties
 *
 * @example
 * const styles = getTabStyles(true, false, true, '#007bff');
 * // Returns: { position: 'relative', borderTop: '1px solid #007bff', ... }
 */
export const getTabStyles = (
	isActive: boolean,
	isLast: boolean,
	isFirst: boolean,
	activeBackgroundColor?: string,
	isMediumScreen?: boolean,
	isRtl?: boolean
): TabStyles => {
	const borderColor = isActive ? activeBackgroundColor : DEFAULT_BORDER_COLOR;

	return {
		position: 'relative',
		borderTop: `1px solid ${borderColor}`,
		borderBottom: isMediumScreen && !isLast ? 'none' : `1px solid ${borderColor}`,
		borderLeft: `1px solid ${borderColor}`,
		borderRight: isMediumScreen || isLast ? `1px solid ${borderColor}` : 'none',
		borderRadius: getBorderRadius(isFirst, isLast, isMediumScreen, isRtl)
	};
};

/**
 * Generates CSS styles for the arrow/connector element between stepper tabs.
 *
 * Creates a rotated square element that appears as an arrow pointing to the next tab.
 * The arrow's border color matches the tab's active state.
 *
 * @param {boolean} isActive - Whether the parent tab is currently active/selected
 * @param {string} [activeBackgroundColor] - Custom border color for active state
 * @param {boolean} [isMediumScreen] - Whether the screen is medium size (vertical layout)
 * @returns {ArrowStyles} CSS style object with position, transform, z-index, and border properties
 *
 * @example
 * const arrowStyles = getArrowStyles(true, '#007bff');
 * // Returns: { position: 'absolute', transform: 'rotate(-45deg)', ... }
 */
export const getArrowStyles = (
	isActive: boolean,
	activeBackgroundColor?: string,
	isMediumScreen?: boolean,
	isRtl?: boolean
): ArrowStyles => ({
	position: 'absolute',
	transform: 'rotate(-45deg)',
	zIndex: 10,
	borderWidth: isRtl
		? isMediumScreen
			? '0px 0px 1px 1px'
			: '1px 0px 0px 1px'
		: isMediumScreen
			? '0px 0px 1px 1px'
			: '0 1px 1px 0',
	borderStyle: 'solid',
	borderColor: isActive ? activeBackgroundColor : DEFAULT_BORDER_COLOR
});

/**
 * Calculates the border-radius CSS value based on tab position.
 *
 * - First tab: rounded on the left side only (or top corners on medium screens)
 * - Last tab: rounded on the right side only (or bottom corners on medium screens)
 * - Middle tabs: no border radius (square corners)
 *
 * @param {boolean} isFirst - Whether this is the first tab in the stepper
 * @param {boolean} isLast - Whether this is the last tab in the stepper
 * @param {boolean} [isMediumScreen] - Whether the screen is medium size (vertical layout)
 * @returns {string} CSS border-radius value using Mantine CSS variables
 *
 * @example
 * getBorderRadius(true, false);       // 'var(--mantine-radius-md) 0 0 var(--mantine-radius-md)'
 * getBorderRadius(false, true);       // '0 var(--mantine-radius-md) var(--mantine-radius-md) 0'
 * getBorderRadius(true, false, true); // 'var(--mantine-radius-md) var(--mantine-radius-md) 0 0'
 * getBorderRadius(false, true, true); // '0 0 var(--mantine-radius-md) var(--mantine-radius-md)'
 * getBorderRadius(false, false);      // '0'
 */
export const getBorderRadius = (
	isFirst: boolean,
	isLast: boolean,
	isMediumScreen?: boolean,
	isRtl?: boolean
): string => {
	if (isMediumScreen) {
		// Vertical layout: first tab has top corners rounded, last tab has bottom corners rounded
		if (isFirst) return 'var(--mantine-radius-md) var(--mantine-radius-md) 0 0';
		if (isLast) return '0 0 var(--mantine-radius-md) var(--mantine-radius-md)';
	} else if (isRtl) {
		// RTL horizontal layout: first tab has right corners rounded, last tab has left corners rounded
		if (isFirst) return '0 var(--mantine-radius-md) var(--mantine-radius-md) 0';
		if (isLast) return 'var(--mantine-radius-md) 0 0 var(--mantine-radius-md)';
	} else {
		// Horizontal layout: first tab has left corners rounded, last tab has right corners rounded
		if (isFirst) return 'var(--mantine-radius-md) 0 0 var(--mantine-radius-md)';
		if (isLast) return '0 var(--mantine-radius-md) var(--mantine-radius-md) 0';
	}

	return '0';
};
