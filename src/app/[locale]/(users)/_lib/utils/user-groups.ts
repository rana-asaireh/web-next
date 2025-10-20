import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema, IKbModalSchema} from '@bloovo/web-core/ui';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {
	ADMIN_USERS_APIS,
	USER_GROUPS_APIS,
	USER_ROLES_APIS
} from '../constants/apis';
import {mutate} from 'swr';
import {IUserGroupAdmin} from '../models/user-group.interface';
import {Role} from '../models/user-data.interface';
import {getFieldTranslation} from '@bloovo/web-core/utils';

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
			label: t('user_groups.group_name'),
			placeholder: t('enter'),
			validations: [{rule: 'required'}]
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			SWRConfig,
			name: 'role',
			label: t('role'),
			placeholder: t('select'),
			validations: [{rule: 'required'}],
			searchable: false,
			clearable: true,
			isDebounced: true,

			options: ({data}) => {
				// if locale isnt passed to schema thats mean it used in zod form only
				if (!locale) return [];
				const roles = data as Role[];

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
			label: t('user_groups.users_in_group'),
			validations: [{rule: 'required'}],
			placeholder: t('select'),
			searchable: true,
			clearable: true,
			multiselect: true,
			options: ({data}) => {
				const users = data as IUserGroupAdmin[];

				return users.map((user) => ({
					label: user.full_name,
					value: user._id,
					id: user._id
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
	const title = isEditMode ? 'user_groups.update' : 'user_groups.create';
	const submitLabel = isEditMode ? 'update' : 'create';

	return {
		title: t(title),
		size: 'md',
		type: 'submit',
		closeIcon: true,
		closeLabel: t('close'),
		submitLabel: t(submitLabel)
	};
};

export const revalidateUserGroupList = ({
	queryString
}: {
	queryString?: string;
}): Promise<undefined[] | undefined> =>
	mutate(USER_GROUPS_APIS.GET_USER_GROUPS({queryString}));
