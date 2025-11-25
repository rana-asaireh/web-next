import {
	FILE_UPLOAD_CATEGORY,
	FILE_UPLOAD_PREVIEW_ACTIONS,
	INPUT_TYPE
} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {ADMIN_USERS_APIS} from '@users/_lib/constants/apis';

export const getAdminUserModalBaseSchema = ({
	t,
	isEditMode,
	isSiteManager
}: {
	t: ITranslateFunction;
	isEditMode?: boolean;
	isSiteManager?: boolean;
}): InputSchema[] => {
	type IOptionItem = {_id: string; name?: string};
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
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'email',
			label: t('modal_email_id_label'),
			placeholder: t('modal_enter_placeholder'),
			disabled: !!isEditMode,
			validations: [{rule: 'required'}, {rule: 'email'}]
		},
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
			options: ({data}) =>
				(Array.isArray(data) ? (data as IOptionItem[]) : []).map(
					(item: IOptionItem) => ({
						id: item?._id,
						value: item?._id,
						label: item?.name || item?._id
					})
				),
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
			options: ({data}) =>
				(Array.isArray(data) ? (data as IOptionItem[]) : []).map(
					(item: IOptionItem) => ({
						id: item?._id,
						value: item?._id,
						label: item?.name || item?._id
					})
				)
		});
	}

	return base;
};

export const getAdminUsersHiringManagerConfigSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema[] => [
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

export const getAdminUsersConvertToAdminSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema => ({
	inputType: INPUT_TYPE.SWITCH,
	name: 'convert_internal_candidate',
	label: t('convert_to_admin')
});

export const getAdminUsersDelegationToggleSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema => ({
	inputType: INPUT_TYPE.SWITCH,
	name: 'is_delegated',
	label: t('modal_delegate_label'),
	size: 'sm'
});

export const getAdminUsersDelegationFormSchema = ({
	t,
	isNotSpecified = false,
	selectedUserRoles = []
}: {
	t: ITranslateFunction;
	isNotSpecified?: boolean;
	selectedUserRoles?: string[];
}): InputSchema[] => {
	type IOptionItem = {_id: string; name?: string; full_name?: string};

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
			options: ({data}: {data?: unknown}) =>
				(Array.isArray(data) ? (data as IOptionItem[]) : []).map(
					(item: IOptionItem) => ({
						id: item?._id,
						value: item?._id,
						label: item?.full_name || item?.name || item?._id
					})
				),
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
			options: ({data}: {data?: unknown}) => {
				const allRoles = Array.isArray(data)
					? (data as IOptionItem[])
					: [];
				// Filter roles to only include those selected by the user
				const filteredRoles =
					selectedUserRoles.length > 0
						? allRoles.filter((item) =>
							selectedUserRoles.includes(item._id)
						)
						: allRoles;

				return filteredRoles.map((item: IOptionItem) => ({
					id: item?._id,
					value: item?._id,
					label: item?.name || item?.full_name || item?._id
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
			validations: [{rule: 'required'}]
		},
		{
			inputType: INPUT_TYPE.DATE_PICKER,
			name: 'delegation_to',
			label: t('modal_to_label'),
			placeholder: t('modal_select_placeholder'),
			columnsSpan: {base: 12, md: 6},
			disabled: isNotSpecified,
			validations: isNotSpecified ? [] : [{rule: 'required'}]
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
