import {ReactNode} from 'react';
import {IDelegatedUsers} from '@users/_lib/models/user-data.interface';
import {ITranslateFunction} from '@bloovo/web-core/models';

export interface IUserMenuSubItem {
	key: string;
	label: string;
	onClick: () => void;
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
	isJobseekerViewShown: boolean;
	userDelegations?: IDelegatedUsers[];
	delegationFeature?: boolean;
	isProfileCompleted?: boolean;
	userType?: string;
	isDelegated?: boolean;
	refreshToken: string;
	userId: string;
	isAdminPath: boolean;
	t: ITranslateFunction;
	switchUser: () => Promise<void>;
	redirectToDefaultPage: ({userType}: {userType: string}) => void;
	delegateUser: ({userId}: {userId: string}) => Promise<void>;
}

export interface IHeaderUserInfo {
	userName: string;
	userType?: string;
	maxWidth?: string;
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
}
