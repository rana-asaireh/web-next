import {ReactNode} from 'react';
import {
	IDelegatedUsers,
	IUserLightData
} from '@users/_lib/models/user-data.interface';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {UserType} from '@users/_lib/models/user.type';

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
	show: boolean;
	onClick?: () => void;
	subItems?: IUserMenuSubItem[];
}

export interface IGetUserMenuItems {
	canSwitchUserAccountType: boolean;
	delegationUsersList?: IDelegatedUsers[];
	isDelegationFeatureEnabled?: boolean;
	isProfileCompleted?: boolean;
	userType: UserType;
	isDelegated?: boolean;
	userLightData?: IUserLightData;
	isPublicPage: boolean;
	t: ITranslateFunction;
	switchUser: () => Promise<void>;
	redirectToDefaultPage: ({userType}: {userType: UserType}) => void;
	delegateUser: ({userId}: {userId?: string}) => Promise<void>;
}

export interface IHeaderUserInfo {
	userName: string;
	userRoles?: string;
	maxWidth?: string;
	roleColor?: string;
	isLoading: boolean;
}

export interface IUseHeaderLgMenuReturn {
	expandedKey: string | null;
	handleMenuItemClick: (itemKey: string) => void;
	getArrowDirection: (
		itemKey: string,
		hasSubItems: boolean
	) => string | undefined;
	resetExpandedKey: () => void;
	getMenuItems: (userMenuItems: IUserMenuItem[]) => (IUserMenuItem & {
		hasSubItems: boolean;
		isLast: boolean;
		arrowDirection: string | undefined;
	})[];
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
