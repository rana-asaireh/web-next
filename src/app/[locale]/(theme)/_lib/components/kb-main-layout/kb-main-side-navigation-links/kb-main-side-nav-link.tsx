import React from 'react';
import {NavLink, Tooltip} from '@mantine/core';
import classes from '@theme/_lib/components/kb-main-layout/styles/kb-main-layout.module.css';
import {NavLinkItemProps} from '../models/kb-main-layout.interface';
import {getActiveSideMenuLink} from '@theme/_lib/components/kb-main-layout/utils/kb-side-nav-layout';
import useKbMainLayoutNavigation from '@theme/_lib/components/kb-main-layout/hooks/use-kb-main-layout-navigation';

const KbMainNavLink: React.FC<NavLinkItemProps> = ({
	label,
	icon,
	route,
	requiredPermissions,
	allowedUserTypes,
	routesToActivate
}) => {
	const {handleNavLinksRouting, isActive, shouldShowNavLink} =
		useKbMainLayoutNavigation({
			routesToActivate,
			requiredPermissions,
			allowedUserTypes,
			route
		});

	const Icon = icon;
	const LeftSectionComponent = Icon ? <Icon size={25} /> : null;

	const {activeBackground, activeFontWeight, activeColor} =
		getActiveSideMenuLink({
			isActive: isActive,
			isOpenNav: false
		});

	if (!shouldShowNavLink) return null;

	return (
		<Tooltip label={label} position="right" transitionProps={{duration: 0}}>
			<NavLink
				key={label}
				className={`${classes.link}`}
				active={isActive}
				c={activeColor}
				fw={activeFontWeight}
				label={LeftSectionComponent}
				bg={activeBackground}
				onClick={handleNavLinksRouting}
				mt={{base: 'sm', xs: 'md'}}
				ta="center"
				w={50}
				h={55}
			></NavLink>
		</Tooltip>
	);
};

export default KbMainNavLink;
