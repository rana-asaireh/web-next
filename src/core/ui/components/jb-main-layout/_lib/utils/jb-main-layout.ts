import {LAYOUT_COLORS} from '@core/ui/theme/constants';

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
	const activeColor = isActiveOrOpen
		? LAYOUT_COLORS.HEADING
		: LAYOUT_COLORS.SUB_HEADING;
	const activeFontWeight = isActiveOrOpen ? 'bold' : 'normal';
	const activeBackground =
		isActiveOrOpen && !isSubMenu
			? LAYOUT_COLORS.MENU
			: 'var(--mantine-color-white)';

	return {
		activeColor,
		activeFontWeight,
		activeBackground
	};
};
