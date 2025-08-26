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
	isJobseekerViewShown: boolean;
	delegationUsers?: IDelegatedUsers[];
	delegationFeature?: boolean;
	isProfileCompleted: boolean;
	userType?: UserType;
	t: ITranslateFunction;
}

export interface IHeaderUserInfo {
	userName: string;
	userType?: string;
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
