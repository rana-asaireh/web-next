import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {USER_GROUPS_APIS, USER_ROLES_APIS} from '../constants/apis';
import {mutate} from 'swr';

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
			inputType: INPUT_TYPE.LOOKUP,
			SWRConfig,
			name: 'role',
			label: t('role'),
			placeholder: t('select'),
			validations: [{rule: 'required'}],
			searchable: true,
			clearable: true,
			isDebounced: true,
			lookup: {
				key: USER_ROLES_APIS.GET_INTERVIEWER_ROLE
			}
		},
		{
			inputType: INPUT_TYPE.LOOKUP,
			SWRConfig,
			name: 'admins',
			label: t('user_groups.users_in_group'),
			validations: [{rule: 'required'}],
			placeholder: t('select'),
			searchable: true,
			clearable: true,
			multiselect: true,
			lookup: {
				key: USER_ROLES_APIS.GET_USERS_BY_ROLE({
					roleId: selectedRole || ''
				}),
				// eslint-disable-next-line @typescript-eslint/no-explicit-any
				getOptionFromItem: ({option}: {option: any}) => ({
					id: option._id,
					value: option._id,
					label: option.full_name
				})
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
