import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema, KbDropdownByApi} from '@bloovo/web-core/ui';
import {revalidateByBaseApiKeys, SWRConfig} from '@core-adapter/_lib/utils/swr';
import {USER_GROUPS_APIS, USER_ROLES_APIS} from '../constants/apis';

export const getUsersGroupInputSchema = ({
	t,
	selectedRole
}: {
	t: ITranslateFunction;
	selectedRole?: string;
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
			isDebounced: true,
			component: KbDropdownByApi,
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
			size: 'lg',
			multiselect: true,
			component: KbDropdownByApi,
			fetchByApi: {
				api: selectedRole
					? USER_ROLES_APIS.GET_USERS_BY_ROLE({roleId: selectedRole})
					: '',
				translationKey: 'full_name',
				searchTermKey: 'name'
			}
		}
	];
};

export const revalidateUserGroupList = ({
	queryString
}: {
	queryString?: string;
}): Promise<undefined[]> =>
	revalidateByBaseApiKeys({
		keysToRevalidate: [USER_GROUPS_APIS.GET_USER_GROUPS({queryString})],
		revalidate: true
	});
