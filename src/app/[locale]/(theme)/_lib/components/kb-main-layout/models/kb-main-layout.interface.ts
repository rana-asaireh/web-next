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
}

export interface IKbMainLayoutProps {
	children: React.ReactNode;
	subItems?: INavItem[];
}

export interface IKbMainLayoutChildProps {
	navList: INavItem[];
	isNavbarOpened?: boolean;
	subItems?: INavItem[];
}
export interface IKbMainLayoutContentProps extends IKbMainLayoutProps {
	isMoreThanXXLScreen: boolean;
	navList: INavItem[];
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
}

export interface IUseKbMainLayoutNavigation {
	isDropdownOpen: boolean;
	isActive: boolean;
	shouldShowNavLink: boolean;
	handleNavLinksRouting: () => void;
}
