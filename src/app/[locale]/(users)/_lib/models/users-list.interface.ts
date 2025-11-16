import {Errors, ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema, ITranslations} from '@bloovo/web-core/ui';
import {TranslationValues} from 'next-intl';
import {FieldValues, UseFormReturn} from 'react-hook-form';
import type {BaseSyntheticEvent} from 'react';
import {IImportUserError} from '@users/_lib/models/import-users.interface';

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

export interface IUsersListResponse {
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
	settingsUsersListData: IUsersListResponse | undefined;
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
	handleClickDeleteOrRestore: ({
		actionType
	}: {
		actionType: string;
	}) => Promise<void>;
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

export interface IUserModalFormValues {
	first_name: string;
	last_name: string;
	email: string;
	employee_number?: string;
	phone_number?: string;
	job_title?: string;
	roles: string[];
	admin_org_structures?: string[];
	can_request_job?: boolean;
	can_receive_applicant?: boolean;
	convert_internal_candidate?: boolean;
	is_delegated?: boolean;
	delegation_roles?: string[];
	delegation_delegatee?: string;
	delegation_from?: string;
	delegation_to?: string;
	delegation_not_specified?: boolean;
}

export interface IRoleDoc {
	_id: string;
	fixed?: boolean;
	name?: string;
}

export interface IRolesResponse {
	docs?: IRoleDoc[];
}

export interface IUseUserModal {
	userId?: string;
	websiteSettings?: {
		enable_internal_data_hub?: boolean;
		internal_candidates_as_admin_users?: boolean;
	};
	onSuccess?: () => void;
}

export interface IUseUserModalReturn {
	methods: UseFormReturn<IUserModalFormValues>;
	baseSchema: InputSchema[];
	hiringManagerSchema: InputSchema[];
	convertToAdminSchema: InputSchema;
	delegationSchema: InputSchema;
	delegationFormSchema: InputSchema[];
	isDelegated: boolean;
	isSubmitting: boolean;
	error: Error | null;
	isHiringManagerSelected: boolean;
	isInternalCandidate: boolean;
	onSubmit: (e?: BaseSyntheticEvent) => Promise<void>;
}

export interface IUseInternalCandidateParams {
	methods: UseFormReturn<IUserModalFormValues>;
	websiteSettings?: {
		enable_internal_data_hub?: boolean;
		internal_candidates_as_admin_users?: boolean;
	};
}

export interface IUseUserModalFormParams {
	t: ITranslateFunction;
	baseSchema: InputSchema[];
	hiringManagerSchema: InputSchema[];
	convertToAdminSchema: InputSchema;
	delegationToggleSchema: InputSchema;
}

export interface IUseUserModalFormReturn {
	methods: UseFormReturn<IUserModalFormValues>;
	delegationFormSchema: InputSchema[];
}

export interface IUseImportUsersModal {
	methods: UseFormReturn<FieldValues>;
	inputsSchema: InputSchema[];
	isLoading: boolean;
	errorsList: IImportUserError[];
	onSubmit: (
		fieldData: FieldValues,
		args: {onClose: () => void}
	) => Promise<void>;
	getFormattedErrorMessage: ({error}: {error: IImportUserError}) => string;
	clearErrors: () => void;
	isSubmitButtonDisabled: boolean;
	resetForm: () => void;
}

export interface IUseUsersListActions {
	handleExportUsersListToExcel: () => void;
	handleDownloadTemplate: () => void;
	openUserModal: () => void;
	closeUserModal: () => void;
	isUserModalOpened: boolean;
	openImportModal: () => void;
	closeImportModal: () => void;
	isImportModalOpened: boolean;
	isDownloadTemplateLoading: boolean;
	isExportUsersListToExcelLoading: boolean;
}

export interface IUserDetailsGrantedRoles {
	roles?: Array<{_id: string} | string>;
	delegatee?: {_id: string} | string;
	delegation_from?: string;
	delegation_to?: string;
	not_specified?: boolean;
}

export interface IUserGrantedRolesPayload {
	roles: string[];
	delegation_from?: string;
	delegation_to?: string;
	delegatee?: string;
	not_specified: boolean;
}

export interface IUserDetailsApiResponse {
	_id: string;
	first_name: string;
	last_name: string;
	email: string;
	employee_number?: string;
	phone_number?: string;
	job_title?: string;
	roles: Array<{_id: string} | string>;
	admin_org_structures?: Array<{_id: string} | string>;
	can_request_job?: boolean;
	can_receive_applicant?: boolean;
	is_delegated?: boolean;
	granted_roles?: IUserDetailsGrantedRoles;
}
