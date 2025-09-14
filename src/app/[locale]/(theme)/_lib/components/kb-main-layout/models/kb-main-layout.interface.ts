import {Icon, IconProps} from '@tabler/icons-react';
import {ForwardRefExoticComponent, RefAttributes} from 'react';

export interface INavItem {
	label: string;
	route?: string;
	subItems?: INavItem[];
	icon?: ForwardRefExoticComponent<IconProps & RefAttributes<Icon>>;
	routesToActivate: string[];
	requiredPermissions?: string[];
	allowedUserTypes?: string[];
	isVisible?: boolean;
	requiredRoles?: string[];
}

export interface IKbMainLayoutProps {
	children: React.ReactNode;
	subItems?: INavItem[];
	isLoadingSideNav?: boolean;
}

export interface IKbMainLayoutChildProps {
	navList: INavItem[];
	isNavbarOpened?: boolean;
	subItems?: INavItem[];
	isLoadingSideNav?: boolean;
}

export interface NavLinkItemProps {
	label: string;
	icon?: ForwardRefExoticComponent<IconProps & RefAttributes<Icon>>;
	route?: string;
	subItems?: INavItem[];
	isSubMenu?: boolean;
	index: number;
	routesToActivate: string[];
	requiredPermissions?: string[];
	allowedUserTypes?: string[];
	isVisible?: boolean;
	requiredRoles?: string[];
}

export interface IUseKbMainLayoutNavigation {
	isDropdownOpen: boolean;
	isActive: boolean;
	handleNavLinksRouting: () => void;
}
