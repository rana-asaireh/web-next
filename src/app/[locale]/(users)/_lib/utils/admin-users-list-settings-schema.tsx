import {ITranslateFunction, LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {IKbButton, InputSchema, ITranslatedEntity} from '@bloovo/web-core/ui';
import {IconPlus, IconFileExcel, IconArrowBarToUp, IconArrowBarDown} from '@tabler/icons-react';
import {getDefaultOptions} from '@theme/_lib/components/dropdown-status-search/utils/dropdown-status-search';
import {ICategory} from '@jobs/_lib/models/stages.interface';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import React from 'react';
import {FILE_UPLOAD_CATEGORY, FILE_UPLOAD_PREVIEW_ACTIONS, INPUT_TYPE} from '@bloovo/web-core/constants';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {ADMIN_USERS_APIS} from '@users/_lib/constants/apis';
import dayjs from 'dayjs';
import {IKbOptionsCallBackParams} from '@bloovo/web-core/inputs';

export const getImportAdminUsersButtonSchema = ({t}: {t: ITranslateFunction}): IKbButton => {
	return {
		label: t('button_import_users'),
		leftSection: (
			<IconArrowBarDown
				size={20}
				stroke={2}
				style={{
					transform: 'rotate(180deg)'
				}}
			/>
		),
		size: 'lg',
		variant: 'light'
	};
};

export const getAdminUsersDownloadTemplateButtonSchema = ({
	t,
	loading = false
}: {
	t: ITranslateFunction;
	fullWidth?: boolean;
	loading?: boolean;
}): IKbButton => {
	return {
		label: t('button_download_template'),
		leftSection: (
			<IconArrowBarToUp
				size={20}
				stroke={2}
				style={{
					transform: 'rotate(180deg)'
				}}
			/>
		),
		size: 'lg',
		loading,
		variant: 'light'
	};
};

export const getAdminUsersExportToExcelButtonSchema = ({
	t,
	loading = false
}: {
	t: ITranslateFunction;
	loading?: boolean;
}): IKbButton => {
	return {
		label: t('button_export_to_excel'),
		leftSection: <IconFileExcel size={20} stroke={2} />,
		size: 'lg',
		variant: 'outline',
		loading
	};
};

export const getAdminUsersAddNewUsersListButtonSchema = ({t}: {t: ITranslateFunction}): IKbButton => {
	return {
		label: t('button_create_new'),
		leftSection: <IconPlus size={20} stroke={2} />,
		size: 'lg'
	};
};

export const getAdminUsersListFilterSettingsSchema = ({
	t,
	locale
}: {
	t: ITranslateFunction;
	locale: string;
}): InputSchema[] => {
	return [
		{
			name: 'roles',
			inputType: INPUT_TYPE.DROPDOWN,
			filterConfig: {
				accordianLabel: 'accordion_role'
			},
			SWRConfig,
			dropdownConfig: {
				api: ADMIN_USERS_APIS.GET_USERS_ROLES,
				searchTermKey: 'name'
			},
			options: ({data}) => {
				return (data as ICategory[]).map(({_id, ...category}) => ({
					id: _id,
					value: _id,
					label: getFieldTranslation({field: category, locale})
				}));
			}
		},
		{
			name: 'org_structures',
			inputType: INPUT_TYPE.DROPDOWN,
			filterConfig: {
				accordianLabel: 'accordion_organization_structure'
			},
			SWRConfig,
			dropdownConfig: {
				api: ADMIN_USERS_APIS.GET_ORG_STRUCTURES,
				searchTermKey: 'search'
			},
			multiselect: true,
			options: ({data}) => {
				return (data as ICategory[]).map(({_id, ...category}) => ({
					id: _id,
					value: _id,
					label: getFieldTranslation({field: category, locale})
				}));
			}
		},
		{
			name: 'status',
			inputType: INPUT_TYPE.DROPDOWN,
			filterConfig: {
				accordianLabel: 'accordion_status',
				// Triggers hasPendingRevalidation revalidation when filter is applied (set by kb-fetch on DELETE).
				revalidateApiKey: ADMIN_USERS_APIS.GET_USERS_LIST
			} as {accordianLabel: string; revalidateApiKey?: string},
			SWRConfig,
			options: () => getDefaultOptions({t})
		}
	];
};

export const getAdminUserModalBaseSchema = ({
	t,
	isEditMode,
	isSiteManager,
	isInternalCandidate,
	locale
}: {
	t: ITranslateFunction;
	isEditMode?: boolean;
	isSiteManager?: boolean;
	isInternalCandidate?: boolean;
	locale: LANGUAGES_ABBREVIATION;
}): InputSchema[] => {
	const base: InputSchema[] = [
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'first_name',
			label: t('modal_first_name_label'),
			placeholder: t('modal_enter_placeholder'),
			validations: [{rule: 'required'}],
			columnsSpan: {base: 12, md: 6}
		},
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'last_name',
			label: t('modal_last_name_label'),
			placeholder: t('modal_enter_placeholder'),
			validations: [{rule: 'required'}],
			columnsSpan: {base: 12, md: 6}
		},
		// Conditionally show convert to admin checkbox above email field (only on create, not edit)
		...(isInternalCandidate && !isEditMode
			? [
					{
						inputType: INPUT_TYPE.SWITCH,
						name: 'convert_internal_candidate',
						label: t('convert_to_admin'),
						shouldUnregister: true
					}
				]
			: []),
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'email',
			label: t('modal_email_id_label'),
			placeholder: t('modal_enter_placeholder'),
			disabled: !!isEditMode,
			validations: [{rule: 'required'}, {rule: 'email'}]
		},
		...(isInternalCandidate && !isEditMode
			? [
					{
						inputType: INPUT_TYPE.TEXT,
						name: 'email_label',
						label: t('convert_to_admin_label')
					}
				]
			: []),
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'employee_number',
			label: t('modal_employee_number_label'),
			placeholder: t('modal_enter_placeholder')
		},
		{
			inputType: INPUT_TYPE.PHONE,
			name: 'phone_number',
			label: t('modal_phone_number_label')
		},
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'job_title',
			label: t('modal_job_title_label'),
			placeholder: t('modal_enter_placeholder')
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			SWRConfig,
			name: 'roles',
			label: t('modal_select_role_label'),
			placeholder: t('modal_select_placeholder'),
			searchable: true,
			multiselect: true,
			isDebounced: true,
			dropdownConfig: {
				api: ADMIN_USERS_APIS.GET_USERS_ROLES,
				searchTermKey: 'name'
			},
			options: ({data}: IKbOptionsCallBackParams) =>
				(Array.isArray(data) ? (data as ITranslatedEntity[]) : []).map((role: ITranslatedEntity) => ({
					id: role._id,
					value: role._id,
					label: getFieldTranslation({field: role, locale})
				})),
			validations: [{rule: 'required'}]
		}
	];

	// Only show org structures when current user is not site manager
	if (!isSiteManager) {
		base.push({
			inputType: INPUT_TYPE.DROPDOWN,
			SWRConfig,
			name: 'admin_org_structures',
			label: t('modal_select_organization_label'),
			placeholder: t('modal_select_placeholder'),
			searchable: true,
			multiselect: true,
			isDebounced: true,
			dropdownConfig: {
				api: ADMIN_USERS_APIS.GET_ORG_STRUCTURES,
				searchTermKey: 'name'
			},
			options: ({data}: IKbOptionsCallBackParams) =>
				(Array.isArray(data) ? (data as ITranslatedEntity[]) : []).map((orgStructure: ITranslatedEntity) => ({
					id: orgStructure._id,
					value: orgStructure._id,
					label: getFieldTranslation({field: orgStructure, locale})
				}))
		});
	}

	return base;
};

export const getAdminUsersHiringManagerConfigSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => [
	{
		inputType: INPUT_TYPE.SWITCH,
		name: 'can_request_job',
		label: t('modal_request_job_label'),
		columnsSpan: 6
	},
	{
		inputType: INPUT_TYPE.SWITCH,
		name: 'can_receive_applicant',
		label: t('modal_receive_applicant_label'),
		columnsSpan: 6
	}
];

export const getAdminUsersDelegationToggleSchema = ({t}: {t: ITranslateFunction}): InputSchema => ({
	inputType: INPUT_TYPE.SWITCH,
	name: 'is_delegated',
	label: t('modal_delegate_label'),
	size: 'sm'
});

export const getAdminUsersDelegationFormSchema = ({
	t,
	isNotSpecified = false,
	selectedUserRoles = [],
	delegationFrom,
	delegatedUserId,
	locale
}: {
	t: ITranslateFunction;
	isNotSpecified?: boolean;
	selectedUserRoles?: string[];
	delegationFrom?: string | Date;
	delegatedUserId?: string;
	locale: LANGUAGES_ABBREVIATION;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.DROPDOWN,
			SWRConfig,
			name: 'delegation_delegatee',
			label: t('modal_delegate_to_label'),
			placeholder: t('modal_enter_placeholder'),
			searchable: true,
			isDebounced: true,
			dropdownConfig: {
				api: `${ADMIN_USERS_APIS.GET_USERS_LIST}?status=active`,
				searchTermKey: 'name'
			},
			// filter out the current user from the options
			options: ({data}: {data?: unknown}) =>
				(Array.isArray(data) ? (data as ITranslatedEntity[]) : [])
					.map((adminUser: ITranslatedEntity & {full_name?: string}) => ({
						id: adminUser?._id,
						value: adminUser?._id,
						label: adminUser?.full_name || adminUser?.name || adminUser?._id
					}))
					.filter((option) => option.value !== delegatedUserId),
			validations: [{rule: 'required'}]
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			SWRConfig,
			name: 'delegation_roles',
			label: t('modal_select_role_label'),
			placeholder: t('modal_select_placeholder'),
			searchable: true,
			multiselect: true,
			isDebounced: true,
			dropdownConfig: {
				api: ADMIN_USERS_APIS.GET_USERS_ROLES,
				searchTermKey: 'name'
			},
			options: ({data}: IKbOptionsCallBackParams) => {
				const allRoles = Array.isArray(data) ? (data as ITranslatedEntity[]) : [];
				// Filter roles to only include those selected by the user
				const filteredRoles =
					selectedUserRoles.length > 0
						? allRoles.filter((roles) => selectedUserRoles.includes(roles._id))
						: allRoles;

				return filteredRoles.map((role: ITranslatedEntity & {full_name?: string}) => ({
					id: role?._id,
					value: role?._id,
					label: getFieldTranslation({field: role, locale}) || role?.full_name
				}));
			},
			validations: [{rule: 'required'}]
		},
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'delegation_period_label',
			label: t('modal_delegate_period_label'),
			columnsSpan: 8
		},
		{
			inputType: INPUT_TYPE.SWITCH,
			name: 'delegation_not_specified',
			label: t('modal_delegate_period_label_not_specified'),
			columnsSpan: 4
		},
		{
			inputType: INPUT_TYPE.DATE_PICKER,
			name: 'delegation_from',
			label: t('modal_from_label'),
			placeholder: t('modal_select_placeholder'),
			columnsSpan: {base: 12, md: 6},
			validations: [{rule: 'required'}],
			minDate: new Date()
		},
		{
			inputType: INPUT_TYPE.DATE_PICKER,
			name: 'delegation_to',
			label: t('modal_to_label'),
			placeholder: t('modal_select_placeholder'),
			columnsSpan: {base: 12, md: 6},
			disabled: isNotSpecified,
			validations: isNotSpecified ? [] : [{rule: 'required'}],
			minDate: delegationFrom ? dayjs(delegationFrom).toDate() : new Date()
		}
	];
};

export const getImportAdminUsersModalSchema = (): InputSchema[] => [
	{
		name: 'usersFile',
		inputType: INPUT_TYPE.FILE_UPLOAD,
		label: '',
		fileInputType: 'DROPZONE',
		fileUploadCategory: FILE_UPLOAD_CATEGORY.DOCUMENT,
		accept: ['.xlsx', '.xls'],
		variant: 'outline',
		validations: [{rule: 'required'}],
		dropzoneProps: {
			maxFiles: 1,
			maxSize: 10
		},
		fileApiConfig: {
			uploadFileUrl: '/files?public=true',
			uploadedFileIdKey: 'file_key',
			getFileUrl: '/files?fileKey={id}'
		},
		fileUploadPreviewActions: [FILE_UPLOAD_PREVIEW_ACTIONS.RE_UPLOAD],
		progressConfig: {
			show: true
		},
		multiple: false
	}
];
