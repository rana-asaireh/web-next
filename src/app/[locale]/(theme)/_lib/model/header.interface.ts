import {ReactNode} from 'react';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {AppRouterInstance} from 'next/dist/shared/lib/app-router-context.shared-runtime';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';

export interface IUserMenuSubItem {
	key: string;
	label: string;
	onClick: () => void;
	highlighted?: boolean; // For special styling (e.g., "back to my account")
}

export interface IUserMenuItem {
	key: string;
	label: string;
	icon?: ReactNode;
	onClick?: () => void;
	subItems?: IUserMenuSubItem[];
}

export interface IGetUserMenuItems {
	userFullData: IUserFullData;
	isPublicPage: boolean;
	isDelegationFeatureEnabled?: boolean;
	jobseekerViewEnabled?: boolean;
	router: AppRouterInstance;
	t: ITranslateFunction;
	tUserSettings: ITranslateFunction; // General translator for account settings (without namespace)
	switchUser: () => Promise<void>;
	delegateUser: ({userId}: {userId?: string}) => Promise<void>;
	websiteSettings?: IWebsiteSettings;
	locale?: string;
}

export interface IHeaderUserInfo {
	userName: string;
	userRoles?: string;
	maxWidth?: string;
	roleColor?: string;
	isLoading: boolean;
}

export interface IHeaderHelpMessages {
	id: string;
	titleKey: string;
	descriptionKey: string;
	listItems?: string[];
	showOnlyWhenDefaultAuth?: boolean;
}

export interface IHeaderUserMenuItemProps {
	item: IUserMenuItem;
	isSubMenuOpened?: boolean;
	isMobile?: boolean;
	children?: ReactNode;
	onItemClick: (action?: () => void) => void;
	onSubMenuToggle?: () => void;
}

export interface IHeaderUserMenuListProps {
	menuItems: IUserMenuItem[];
	openedSubMenuKey?: string;
	isMobile?: boolean;
	showDividers?: boolean;
	onItemClick: (action?: () => void) => void;
	onSubMenuToggle?: (key: string) => void;
}

export interface IHeaderUserSubMenuItemsProps {
	subItems?: IUserMenuSubItem[];
	onItemClick: (action?: () => void) => void;
}
