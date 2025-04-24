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

export interface IJbMainLayoutProps {
	children: React.ReactNode;
}

export interface IJbMainLayoutChildProps {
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
}

export interface IUseJbMainLayoutNavigation {
	isDropdownOpen: boolean;
	isActive: boolean;
	handleNavLinksRouting: () => void;
}
