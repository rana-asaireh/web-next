import {NavLink} from '@mantine/core';
import classes from '@core/ui/components/jb-main-layout/styles/jb-main-layout.module.css';
import {getActiveSideMenuLink} from '@core/ui/components/jb-main-layout/_lib/utils/jb-main-layout';
import useJbMainLayoutNavigation from '@core/ui/components/jb-main-layout/_lib/hooks/use-jb-main-layout-navigation';
import {NavLinkItemProps} from './models/jb-main-layout.interface';
import {IconChevronRight} from '@tabler/icons-react';
import {IconSizeValues} from '@core/ui/theme/constants';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';

const JbNavLink: React.FC<NavLinkItemProps> = ({
	label,
	icon,
	route,
	subItems,
	index,
	isSubMenu = false,
	routesToActivate
}) => {
	const {isDropdownOpen, handleNavLinksRouting, isActive} =
		useJbMainLayoutNavigation({
			subItems,
			routesToActivate,
			route
		});
	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();

	const ICON = icon;
	const LeftSectionComponent = ICON ? (
		<ICON className={classes.icon} />
	) : null;
	const rightSectionComponent = subItems ? (
		<IconChevronRight
			size={IconSizeValues.md}
			stroke={1.5}
			className={`${classes.rightSection} ${!isDropdownOpen ? classes.resetRouteIconRtl : ''}`}
		/>
	) : null;
	const {activeBackground, activeFontWeight, activeColor} =
		getActiveSideMenuLink({
			isActive: isActive,
			isOpenNav: isDropdownOpen,
			isSubMenu
		});

	return (
		<NavLink
			key={label}
			opened={isDropdownOpen}
			label={label}
			mb="sm"
			className={isSubMenu ? classes.navLinkChildren : classes.nav}
			active={isDropdownOpen || isActive}
			c={activeColor}
			fw={activeFontWeight}
			leftSection={LeftSectionComponent}
			rightSection={rightSectionComponent}
			bg={activeBackground}
			onClick={handleNavLinksRouting}
			childrenOffset={18}
		>
			{subItems && (
				<>
					{subItems?.map((child, childIndex) => {
						const requiredPermissions = child?.requiredPermissions;
						const allowedUserTypes = child?.allowedUserTypes;

						return !requiredPermissions ||
							isAllowedUserTypeToPerformAction({
								userTypes: allowedUserTypes as string[]
							}) ||
							hasPermission({
								requiredPermissions:
									requiredPermissions as string[]
							}) ? (
								<JbNavLink
									key={`${label}-${index}-${childIndex}`}
									{...child}
									index={childIndex}
									isSubMenu
								/>
							) : null;
					})}
				</>
			)}
		</NavLink>
	);
};

export default JbNavLink;
