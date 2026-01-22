import {IAdminUserData, IRole} from './user-data.interface';
import {Errors} from '@bloovo/web-core/models';
import {InputSchema, IElasticResponse} from '@bloovo/web-core/ui';
import {FieldValues, UseFormReturn} from 'react-hook-form';
import type {BaseSyntheticEvent} from 'react';
import {IImportAdminUserError} from '@users/_lib/models/import-admin-users.interface';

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
	handleClickDeleteOrRestore: ({actionType}: {actionType: string}) => Promise<void>;
}

export interface IUsersListBadgesSectionProps {
	title: string;
	data: IRole[];
	modalTitle: string;
	noDataAvailableMessage?: string;
	isClickable?: boolean;
}

export interface IUserModalFormValues {
	_id?: string;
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
	convert_internal_candidate?: string[];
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
	delegationSchema: InputSchema;
	delegationFormSchema: InputSchema[];
	delegationRolesKey: string;
	isDelegated: boolean;
	isSubmitting: boolean;
	isLoadingUserData: boolean;
	error: Error | null;
	isHiringManagerSelected: (roles: string[] | string | undefined) => boolean;
	isInternalCandidate: boolean;
	onSubmit: (e?: BaseSyntheticEvent) => Promise<void>;
	submitLabel: string;
	title: string;
}

export interface IUseConvertInternalCandidateToAdminParams {
	methods: UseFormReturn<IUserModalFormValues>;
}

export interface IUseAdminUserSubmitModalFormReturn {
	methods: UseFormReturn<IUserModalFormValues>;
	delegationFormSchema: InputSchema[];
	delegationRolesKey: string;
	isDelegated: boolean;
}

export interface IUseImportAdminUsersModal {
	methods: UseFormReturn<FieldValues>;
	inputsSchema: InputSchema[];
	isLoading: boolean;
	errorsList: IImportAdminUserError[];
	onSubmit: (fieldData: FieldValues, args: {onClose: () => void}) => Promise<void>;
	getFormattedErrorMessage: ({error}: {error: IImportAdminUserError}) => string;
	clearErrors: () => void;
	resetForm: () => void;
	isUploadingFile: boolean;
	handleFileUploadStart: () => void;
	handleFileUploadEnd: () => void;
}

export interface IUseAdminUsersListActions {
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
	roles?: Array<{_id: string}>;
	delegatee?: {_id: string};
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
	roles: Array<{_id: string}>;
	admin_org_structures?: Array<{_id: string}>;
	can_request_job?: boolean;
	can_receive_applicant?: boolean;
	is_delegated?: boolean;
	granted_roles?: IUserDetailsGrantedRoles;
}

export interface IUseUserModalConfigReturn {
	methods: UseFormReturn<IUserModalFormValues>;
	baseSchema: InputSchema[];
	hiringManagerSchema: InputSchema[];
	delegationSchema: InputSchema;
	delegationFormSchema: InputSchema[];
	delegationRolesKey: string;
	isDelegated: boolean;
	isHiringManagerSelected: (roles: string[] | string | undefined) => boolean;
	isInternalCandidate: boolean;
	isLoadingUserData: boolean;
	title: string;
	submitLabel: string;
	createSuccessMessage: string;
	updateSuccessMessage: string;
	isEditMode: boolean;
}

export interface IUseUserModalSubmitArgs {
	methods: UseFormReturn<IUserModalFormValues>;
	userId?: string;
	onSuccess?: () => void;
	createSuccessMessage: string;
	updateSuccessMessage: string;
}
export interface IUseUserModalSubmitReturn {
	isSubmitting: boolean;
	error: Error | null;
	onSubmit: (e?: React.BaseSyntheticEvent) => Promise<void>;
}

export interface IAdminUserBaseFieldsFormProps {
	baseSchema: InputSchema[];
	hiringManagerSchema: InputSchema[];
	isHiringManagerSelected: (roles: string[] | string | undefined) => boolean;
	methods?: UseFormReturn;
}

export interface IDelegationToggleProps {
	delegationSchema: InputSchema;
}
