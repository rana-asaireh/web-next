import {IAdminUserData, IRole} from './user-data.interface';
import {Errors, ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema, IElasticResponse} from '@bloovo/web-core/ui';
import {FieldValues, UseFormReturn} from 'react-hook-form';
import type {BaseSyntheticEvent} from 'react';
import {IImportUserError} from '@users/_lib/models/import-users.interface';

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
	isEditModalOpen: boolean;
	closeEditModal: () => void;
	handleClickDeleteOrRestore: ({
		actionType
	}: {
		actionType: string;
	}) => Promise<void>;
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
	clickable?: boolean;
}

export interface IUsersBadgesModalProps {
	title: string;
	data: IRole[];
}

export interface IUsersListBadgesProps {
	data: IRole[];
	modalTitle: string;
	isClickable?: boolean;
}

export interface IUsersListBadgesSectionProps {
	title: string;
	data: IRole[];
	modalTitle: string;
	noDataAvailableMessage: string;
	isClickable?: boolean;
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

export interface IUseSubmitAdminUserModalReturn {
	methods: UseFormReturn<IUserModalFormValues>;
	baseSchema: InputSchema[];
	hiringManagerSchema: InputSchema[];
	convertToAdminSchema: InputSchema;
	delegationSchema: InputSchema;
	delegationFormSchema: InputSchema[];
	isDelegated: boolean;
	isSubmitting: boolean;
	isLoadingUserData: boolean;
	error: Error | null;
	isHiringManagerSelected: boolean;
	isInternalCandidate: boolean;
	onSubmit: (e?: BaseSyntheticEvent) => Promise<void>;
	submitLabel: string;
	title: string;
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
	resetForm: () => void;
	isUploadingFile: boolean;
	handleFileUploadStart: () => void;
	handleFileUploadEnd: () => void;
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
