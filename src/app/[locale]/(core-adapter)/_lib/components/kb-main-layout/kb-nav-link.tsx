import React from 'react';
import {NavLink, Tooltip} from '@mantine/core';
import classes from './styles/kb-main-layout.module.css';
import {NavLinkItemProps} from './models/kb-main-layout.interface';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {getActiveSideMenuLink} from '@core-adapter/_lib/components/kb-main-layout/utils/kb-main-layout';
import useKbMainLayoutNavigation from '@core-adapter/_lib/components/kb-main-layout/hooks/use-kb-main-layout-navigation';

const KbNavLink: React.FC<NavLinkItemProps> = ({
	label,
	icon,
	route,
	requiredPermissions,
	allowedUserTypes,
	isSubMenu = false,
	routesToActivate
}) => {
	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();

	const {isDropdownOpen, handleNavLinksRouting, isActive} =
		useKbMainLayoutNavigation({
			routesToActivate,
			route
		});

	const LeftSectionComponent = icon ? React.createElement(icon) : null;

	const {activeBackground, activeFontWeight, activeColor} =
		getActiveSideMenuLink({
			isActive: isActive,
			isOpenNav: isDropdownOpen,
			isSubMenu
		});

	const noChecksRequired =
		!requiredPermissions?.length && !allowedUserTypes?.length;

	const userHasRequiredPermissions =
		!!requiredPermissions?.length &&
		hasPermission({
			requiredPermissions: requiredPermissions as string[]
		});

	const userIsFromAllowedType =
		!!allowedUserTypes?.length &&
		isAllowedUserTypeToPerformAction({
			userTypes: allowedUserTypes as string[]
		});

	const shouldShowNavLink =
		noChecksRequired || userHasRequiredPermissions || userIsFromAllowedType;

	if (!shouldShowNavLink) return null;

	return (
		<Tooltip label={label} position="right" transitionProps={{duration: 0}}>
			<NavLink
				key={label}
				className={`${classes.link}`}
				opened={isDropdownOpen}
				active={isDropdownOpen || isActive}
				c={activeColor}
				fw={activeFontWeight}
				label={LeftSectionComponent}
				bg={activeBackground}
				onClick={handleNavLinksRouting}
				mt="md"
				ta="center"
				w={50}
				h={55}
			></NavLink>
		</Tooltip>
	);
};

export default KbNavLink;
