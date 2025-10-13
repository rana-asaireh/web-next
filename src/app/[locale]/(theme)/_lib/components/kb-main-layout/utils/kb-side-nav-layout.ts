import {applyOpacityToColor} from '@bloovo/web-core/theme';

// Utility function to determine styles for active side menu links
export const getActiveSideMenuLink = ({
	isActive = false,
	isOpenNav = false,
	depth = 0,
	primaryColor
}: {
	isActive: boolean;
	isOpenNav?: boolean;
	depth?: number;
	primaryColor?: string;
}): {
	activeColor: string;
	activeFontWeight: string;
	activeBackground: string;
	subMenuActiveColor: string;
	subMenuActiveBackground: string;
	subMenuItemsActiveBackground: string;
} => {
	const isActiveOrOpen = isActive || isOpenNav;

	const activeStyles = {
		activeColor: 'primary',
		activeFontWeight: 'bolder',
		activeBackground: 'primary.3',
		subMenuActiveColor: 'white',
		subMenuActiveBackground: 'primary',
		subMenuItemsActiveBackground: getSubItemBackgroundBasedOnDepth({
			depth,
			primaryColor
		})
	};

	const inactiveStyles = {
		activeColor: 'misc.9',
		activeFontWeight: 'normal',
		activeBackground: '',
		subMenuActiveColor: 'misc.9',
		subMenuActiveBackground: '',
		subMenuItemsActiveBackground: ''
	};

	return isActiveOrOpen ? activeStyles : inactiveStyles;
};

// reflect suitable color gradient based on nav level depth starting from primary.3
const getSubItemBackgroundBasedOnDepth = ({
	depth,
	primaryColor
}: {
	depth: number;
	primaryColor?: string;
}): string => {
	if (!primaryColor) return '';

	switch (depth) {
		case 0:
			return primaryColor;

		case 1:
			return applyOpacityToColor({
				color: primaryColor,
				opacity: 0.6
			});

		case 2:
			return 'primary.3';

		default:
			return primaryColor;
	}
};
