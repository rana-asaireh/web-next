import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema, KbDropdownByApi} from '@bloovo/web-core/ui';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {
	ADMIN_USERS_APIS,
	USER_GROUPS_APIS,
	USER_ROLES_APIS
} from '../constants/apis';
import {mutate} from 'swr';

export const getUsersGroupInputSchema = ({
	t
}: {
	t: ITranslateFunction;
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
			inputType: INPUT_TYPE.SELECT,
			SWRConfig,
			name: 'role',
			label: t('role'),
			placeholder: t('select'),
			validations: [{rule: 'required'}],
			searchable: true,
			clearable: true,
			component: KbDropdownByApi,
			isDebounced: true,
			fetchByApi: {
				api: USER_ROLES_APIS.GET_INTERVIEWER_ROLE
			}
		},
		{
			inputType: INPUT_TYPE.SELECT,
			SWRConfig,
			name: 'admins',
			label: t('user_groups.users_in_group'),
			validations: [{rule: 'required'}],
			placeholder: t('select'),
			searchable: true,
			clearable: true,
			component: KbDropdownByApi,
			multiselect: true,
			fetchByApi: {
				api: ADMIN_USERS_APIS.GET_USERS_BY_ROLE({}),
				translationKey: 'full_name',
				dependentKey: 'role',
				dependentPreferredKey: 'roles',
				searchTermKey: 'name'
			}
		}
	];
};

export const revalidateUserGroupList = ({
	queryString
}: {
	queryString?: string;
}): Promise<undefined[] | undefined> =>
	mutate(USER_GROUPS_APIS.GET_USER_GROUPS({queryString}));
