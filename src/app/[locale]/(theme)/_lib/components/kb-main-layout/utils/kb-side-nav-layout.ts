// Utility function to determine styles for active side menu links
export const getActiveSideMenuLink = ({
	isActive = false,
	isOpenNav = false,
	depth = 0
}: {
	isActive: boolean;
	isOpenNav?: boolean;
	depth?: number;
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
		subMenuItemsActiveBackground: getSubItemBackgroundBasedOnDepth({depth})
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
const getSubItemBackgroundBasedOnDepth = ({depth}: {depth: number}): string => {
	// start from primary.3 and go down one step per depth
	const startShade = 3;
	const newShade = Math.max(startShade - depth, 0); // don't go below 0

	return `primary.${newShade}`;
};
