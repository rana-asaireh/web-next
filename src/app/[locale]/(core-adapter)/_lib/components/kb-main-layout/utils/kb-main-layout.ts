// Utility function to determine styles for active side menu links
export const getActiveSideMenuLink = ({
	isActive = false,
	isOpenNav = false
}: {
	isActive: boolean;
	isOpenNav?: boolean;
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
		activeBackground: 'primary.1',
		subMenuActiveColor: 'white',
		subMenuActiveBackground: 'primary',
		subMenuItemsActiveBackground: 'primary.3'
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
