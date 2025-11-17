import {Errors} from '@bloovo/web-core/models';
import {
	IElasticResponse,
	IKbListCardItem,
	ITranslatedEntity,
	ITranslations
} from '@bloovo/web-core/ui';

export interface ISettingsUserOrgStructure {
	name?: string;
	translations?: ITranslations;
}

export interface IUser extends IKbListCardItem {
	full_name: string;
	first_name: string;
	last_name: string;
	fixed_user: boolean;
	email: string;
	job_title?: string;
	phone_number?: string;
	deleted: boolean;
	roles: ITranslatedEntity[];
	admin_org_structures: ISettingsUserOrgStructure[];
	is_delegated: boolean;
}

export interface ISettingsUsersListResponse extends IElasticResponse {
	docs: IUser[];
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

export interface IUserBadgeItem extends ITranslatedEntity {
	id?: string | number;
	fixed?: boolean;
}

export interface IUseUsersListCardBadgesOptions {
	data: IUserBadgeItem[];
}

export interface IUseUsersListCardBadgesReturn {
	showViewDetailsModal: boolean;
	openViewDetails: () => void;
	closeViewDetails: () => void;
	data: IUserBadgeItem[];
	dataToDisplay: IUserBadgeItem[];
	hasMore: boolean;
	getChipTitle: (chipData: IUserBadgeItem) => string;
}

export interface IUserBadgeItemProps {
	item: IUserBadgeItem;
	isRenderedInModal?: boolean;
}

export interface IUsersListBadgesModalProps {
	opened: boolean;
	onClose: () => void;
	setOpened: (opened: boolean) => void;
	title: string;
	data: IUserBadgeItem[];
}

export interface IUsersListBadgesProps {
	data: IUserBadgeItem[];
	modalTitle: string;
}

export interface IUsersListBadgesSectionProps {
	title: string;
	data: IUserBadgeItem[];
	modalTitle: string;
	noDataAvailableMessage: string;
}
