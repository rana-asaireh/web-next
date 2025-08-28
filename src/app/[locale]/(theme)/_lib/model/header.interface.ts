import {ReactNode} from 'react';
import {IDelegatedUsers} from '@users/_lib/models/user-data.interface';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {UserType} from '@users/_lib/models/user.type';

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
	canSwitchUserAccountType: boolean;
	delegationUsersList?: IDelegatedUsers[];
	isDelegationFeatureEnabled?: boolean;
	isProfileCompleted: boolean;
	userType?: UserType;
	t: ITranslateFunction;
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
