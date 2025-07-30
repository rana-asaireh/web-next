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
}

export interface IKbMainLayoutChildProps {
	navList: INavItem[];
}
export interface IKbMainLayoutContentProps extends IKbMainLayoutProps {
	navList: INavItem[];
	isMoreThanXXLScreen: boolean;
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
	handleNavLinksRouting: () => void;
}
