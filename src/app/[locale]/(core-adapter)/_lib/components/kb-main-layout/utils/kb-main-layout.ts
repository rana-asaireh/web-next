export const getActiveSideMenuLink = ({
	isActive = false,
	isOpenNav = false,
	isSubMenu = false
}: {
	isActive: boolean;
	isOpenNav?: boolean;
	isSubMenu?: boolean;
}): {
	activeColor: string;
	activeFontWeight: 'bold' | 'normal';
	activeBackground: string;
} => {
	const isActiveOrOpen = isOpenNav || isActive;
	const activeColor = isActiveOrOpen ? 'primary' : 'misc.9';
	const activeFontWeight = isActiveOrOpen ? 'bold' : 'normal';
	const activeBackground = isActiveOrOpen && !isSubMenu ? 'primary.1' : '';

	return {
		activeColor,
		activeFontWeight,
		activeBackground
	};
};
