import {NavLink, Text} from '@mantine/core';
import classes from '@core-adapter/_lib/components/kb-main-layout/styles/kb-main-layout.module.css';
import {NavLinkItemProps} from '../models/kb-main-layout.interface';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {getActiveSideMenuLink} from '@core-adapter/_lib/components/kb-main-layout/utils/kb-main-layout';
import useKbMainLayoutNavigation from '@core-adapter/_lib/components/kb-main-layout/hooks/use-kb-main-layout-navigation';
import React from 'react';
import {IconMinus, IconPlus} from '@tabler/icons-react';

const KbSubNavLink: React.FC<NavLinkItemProps> = ({
	label,
	route,
	subItems,
	index,
	requiredPermissions,
	allowedUserTypes,
	isSubMenu = false,
	routesToActivate
}) => {
	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();

	const {isDropdownOpen, handleNavLinksRouting, isActive, shouldShowNavLink} =
		useKbMainLayoutNavigation({
			subItems,
			routesToActivate,
			requiredPermissions,
			allowedUserTypes,
			route
		});

	const {
		subMenuActiveBackground,
		subMenuItemsActiveBackground,
		activeFontWeight,
		subMenuActiveColor
	} = getActiveSideMenuLink({
		isActive: isActive,
		isOpenNav: isDropdownOpen
	});

	if (!shouldShowNavLink) return null;

	return (
		<NavLink
			key={label}
			opened={isDropdownOpen}
			label={<Text fz="md">{label}</Text>}
			disableRightSectionRotation
			active={isDropdownOpen || isActive}
			c={subMenuActiveColor}
			className={classes.subLink}
			fw={activeFontWeight}
			bg={
				isSubMenu
					? subMenuItemsActiveBackground
					: subMenuActiveBackground
			}
			p="md"
			ps={isSubMenu ? 'lg' : 'md'}
			childrenOffset={0}
			rightSection={
				!!subItems?.length &&
				(isDropdownOpen ? (
					<IconMinus size={16} />
				) : (
					<IconPlus size={16} />
				))
			}
			onClick={handleNavLinksRouting}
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
								<KbSubNavLink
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

export default KbSubNavLink;
