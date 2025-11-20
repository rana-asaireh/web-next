import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema, IKbModalSchema} from '@bloovo/web-core/ui';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {ADMIN_USERS_APIS, USER_ROLES_APIS} from '@users/_lib/constants/apis';
import {IRole} from '@users/_lib/models/user-data.interface';
import {formatDate, getFieldTranslation} from '@bloovo/web-core/utils';
import {Locale} from '@/i18n/i18n-config';
import {IUserGroupAdmin} from '@users/_lib/models/users-group/users-group.interface';

export const getUsersGroupInputSchema = ({
	t,
	locale
}: {
	t: ITranslateFunction;
	locale?: string;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'name',
			label: t('users_group.group_name'),
			placeholder: t('settings.enter'),
			validations: [{rule: 'required'}]
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			SWRConfig,
			name: 'role',
			label: t('settings.role'),
			validations: [{rule: 'required'}],
			placeholder: t('core.select'),
			searchable: false,
			clearable: true,
			options: ({data}) => {
				// if locale isnt passed to schema thats mean it used in zod form only
				if (!locale) return [];
				const roles = data as IRole[];

				return roles.map((role) => ({
					label: getFieldTranslation({
						locale,
						field: role
					}),
					value: role._id,
					id: role._id
				}));
			},
			dropdownConfig: {
				api: USER_ROLES_APIS.GET_INTERVIEWER_ROLE
			}
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			SWRConfig,
			name: 'admins',
			label: t('users_group.users_in_group'),
			validations: [{rule: 'required'}],
			placeholder: t('core.select'),
			clearable: true,
			multiselect: true,
			options: ({data}) => {
				const users = data as IUserGroupAdmin[];

				return users.map(({full_name, _id}) => ({
					label: full_name,
					value: _id,
					id: _id
				}));
			},
			dropdownConfig: {
				api: ADMIN_USERS_APIS.GET_USERS_BY_ROLE({}),
				affectingFieldKey: 'role',
				affectingFieldQueryParamKey: 'roles',
				searchTermKey: 'name'
			}
		}
	];
};

/**
 * Generates a modal schema configuration for creating or updating a user group.
 *
 * @param params - The parameters for configuring the modal.
 * @param params.isEditMode - Boolean indicating if the modal is in edit mode.
 * @param params.t - Translation function for localizing modal labels.
 * @returns The modal schema object for user group creation or update.
 */
export const getUserGroupModalSchema = ({
	isEditMode,
	t
}: {
	isEditMode: boolean;
	t: ITranslateFunction;
}): IKbModalSchema => {
	const title = isEditMode ? 'users_group.update' : 'users_group.create';
	const submitLabel = isEditMode ? 'settings.update' : 'settings.create';

	return {
		title: t(title),
		size: 'md',
		type: 'submit',
		closeIcon: true,
		closeLabel: t('settings.close'),
		submitLabel: t(submitLabel)
	};
};

export const formatCreatedOn = ({
	date,
	locale,
	t
}: {
	date?: Date;
	locale: Locale;
	t: ITranslateFunction;
}): string => {
	if (!date) return '';

	return t('created_on', {
		date: formatDate({dateString: date, locale})
	});
};
