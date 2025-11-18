import {Errors} from '@bloovo/web-core/models';
import {IElasticResponse} from '@bloovo/web-core/ui';
import {IAdminUserData, IRole} from './user-data.interface';

export interface ISettingsUsersListResponse extends IElasticResponse {
	docs: IAdminUserData[];
}

export interface IUseUsersList {
	settingsUsersListData: ISettingsUsersListResponse | undefined;
	isLoadingSettingsUsersList: boolean;
	settingsUsersListError: Errors | null;
}

export interface IUserActionsHookResult {
	requiredPermissions: {
		add: string[];
		edit: string[];
		deleteRestore: string[];
	};
	handleUserListAction: ({actionType}: {actionType: string}) => Promise<void>;
}

export interface IUseUsersListCardBadgesOptions {
	data: IRole[];
}

export interface IUseUsersListCardBadgesReturn {
	showViewDetailsModal: boolean;
	openViewDetails: () => void;
	closeViewDetails: () => void;
	data: IRole[];
	dataToDisplay: IRole[];
	hasMore: boolean;
	getChipTitle: (chipData: IRole) => string;
}

export interface IUserBadgeItemProps {
	item: IRole;
	isRenderedInModal?: boolean;
}

export interface IUsersListMoreButtonProps {
	title: string;
	data: IRole[];
}

export interface IUsersListBadgesProps {
	data: IRole[];
	modalTitle: string;
}

export interface IUsersListBadgesSectionProps {
	title: string;
	data: IRole[];
	modalTitle: string;
	noDataAvailableMessage: string;
}
