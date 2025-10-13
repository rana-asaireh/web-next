import {Divider, NavLink, Text} from '@mantine/core';
import classes from '@theme/_lib/components/kb-main-layout/styles/kb-main-layout.module.css';
import {NavLinkItemProps} from '../models/kb-main-layout.interface';
import {getActiveSideMenuLink} from '@theme/_lib/components/kb-main-layout/utils/kb-side-nav-layout';
import useKbMainLayoutNavigation from '@theme/_lib/components/kb-main-layout/hooks/use-kb-main-layout-navigation';
import React from 'react';
import {IconMinus, IconPlus} from '@tabler/icons-react';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {PRIMARY_COLOR} from '@theme/_lib/utils/theme.constant';

const KbSubNavLink: React.FC<NavLinkItemProps> = ({
	label,
	route,
	subItems,
	index,
	requiredPermissions,
	allowedUserTypes,
	requiredRoles,
	isVisible,
	isSubMenu = false,
	routesToActivate,
	depth = 0
}) => {
	const {settings} = useWebsiteSettings();
	const primaryColor = settings?.primary_color || PRIMARY_COLOR;
	const {isDropdownOpen, handleNavLinksRouting, isActive} =
		useKbMainLayoutNavigation({
			subItems,
			routesToActivate,
			route
		});

	const {
		subMenuActiveBackground,
		subMenuItemsActiveBackground,
		activeFontWeight,
		subMenuActiveColor
	} = getActiveSideMenuLink({
		isActive: isActive,
		isOpenNav: isDropdownOpen,
		depth,
		primaryColor
	});

	return (
		<KbProtected
			allowedUserTypes={allowedUserTypes}
			requiredPermissions={requiredPermissions}
			requiredRoles={requiredRoles}
			isVisible={isVisible}
		>
			<NavLink
				key={label}
				opened={isDropdownOpen}
				label={
					<Text
						fz="md"
						c={depth > 1 && isActive ? primaryColor : 'inherit'}
					>
						{label}
					</Text>
				}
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
						{subItems?.map((child, childIndex) => (
							<KbSubNavLink
								key={`${label}-${index}-${childIndex}`}
								{...child}
								index={childIndex}
								isSubMenu
								depth={(depth ?? 0) + 1}
							/>
						))}
					</>
				)}
			</NavLink>
			{!isSubMenu && <Divider />}
		</KbProtected>
	);
};

export default KbSubNavLink;
