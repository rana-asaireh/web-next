import {Errors} from '@bloovo/web-core/models';
import {ITranslations} from '@bloovo/web-core/ui';
import {TranslationValues} from 'next-intl';

export interface ISettingsUserRole {
	_id: string;
	name: string;
	fixed: boolean;
	translations?: ITranslations;
}

export interface ISettingsUserOrgStructure {
	name?: string;
	translations?: ITranslations;
}

export interface IUser {
	_id: string;
	full_name: string;
	first_name: string;
	last_name: string;
	fixed_user: boolean;
	email: string;
	job_title?: string;
	phone_number?: string;
	deleted: boolean;
	roles: ISettingsUserRole[];
	admin_org_structures: ISettingsUserOrgStructure[];
	is_delegated: boolean;
}

export interface ISettingsUsersListResponse {
	docs: IUser[];
	hasNextPage: boolean;
	hasPrevPage: boolean;
	limit: number;
	nextPage?: number | null;
	page: number;
	pagingCounter: number;
	totalPages: number;
	totalDocs: number;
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
	hasPermission: ({
		requiredPermissions
	}: {
		requiredPermissions: string[];
	}) => boolean;
	isAllowedUserTypeToPerformAction: ({
		userTypes
	}: {
		userTypes: string[];
	}) => boolean;
	handleUserListAction: ({actionType}: {actionType: string}) => Promise<void>;
	getModalTranslations: (key: string, values?: TranslationValues) => string;
	isEditModalOpen: boolean;
	closeEditModal: () => void;
}

export type TUsersListBadgesVariant = 'roles' | 'org_structures';

export interface IUserBadgeItem {
	_id?: string | number;
	id?: string | number;
	name?: string;
	fixed?: boolean;
	translations?: ITranslations;
}

export interface IUseUsersListCardBadgesOptions {
	data: IUserBadgeItem[];
	variant: TUsersListBadgesVariant;
}

export interface IUseUsersListCardBadgesReturn {
	showViewDetailsModal: boolean;
	setShowViewDetailsModal: (opened: boolean) => void;
	openViewDetails: () => void;
	closeViewDetails: () => void;
	data: IUserBadgeItem[];
	dataToDisplay: IUserBadgeItem[];
	hasMore: boolean;
	getChipTitle: (chipData: IUserBadgeItem) => string;
	modalTitle: string;
}

export interface IUserBadgeItemProps {
	item: IUserBadgeItem;
	getChipTitle: (chipData: IUserBadgeItem) => string;
	isRenderedInModal?: boolean;
}

export interface IUsersListBadgesModalProps {
	opened: boolean;
	onClose: () => void;
	setOpened: (opened: boolean) => void;
	title: string;
	data: IUserBadgeItem[];
	getChipTitle: (chipData: IUserBadgeItem) => string;
}

export interface IUsersListBadgesProps {
	data: IUserBadgeItem[];
	variant: TUsersListBadgesVariant;
}

export interface IUsersListBadgesSectionProps {
	title: string;
	data: IUserBadgeItem[];
	variant: TUsersListBadgesVariant;
	noDataAvailableMessage: string;
	allowBadgeClick: boolean;
	onClickRole?: (roleId: string) => void;
}
