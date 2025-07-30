import {NavLink} from '@mantine/core';
import classes from './styles/kb-main-layout.module.css';
import {NavLinkItemProps} from './models/kb-main-layout.interface';
import {IconChevronRight} from '@tabler/icons-react';
import {IconSizeValues} from '@bloovo/web-core/theme';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {getActiveSideMenuLink} from '@core-adapter/_lib/components/kb-main-layout/utils/kb-main-layout';
import useKbMainLayoutNavigation from '@core-adapter/_lib/components/kb-main-layout/hooks/use-kb-main-layout-navigation';

const KbNavLink: React.FC<NavLinkItemProps> = ({
	label,
	icon,
	route,
	subItems,
	index,
	requiredPermissions,
	allowedUserTypes,
	isSubMenu = false,
	routesToActivate
}) => {
	const {isDropdownOpen, handleNavLinksRouting, isActive} =
		useKbMainLayoutNavigation({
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
								<KbNavLink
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

export default KbNavLink;
