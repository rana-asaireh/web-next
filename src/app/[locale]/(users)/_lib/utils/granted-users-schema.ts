import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {USERS_APIS} from '../constants/apis';
import {ICategory} from '@jobs/_lib/models/stages.interface';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {IKbOptionsCallBackParams} from '@bloovo/web-core/inputs';
import {InputSchema} from '@bloovo/web-core/ui';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';

export const getGrantedUsersFilterSchema = ({
	locale
}: {
	locale: string;
}): InputSchema[] => {
	return [
		{
			name: 'role',
			inputType: INPUT_TYPE.DROPDOWN,
			filterConfig: {
				accordianLabel: 'role'
			},
			SWRConfig,
			dropdownConfig: {
				api: USERS_APIS.GET_USERS_ROLES
			},
			options: ({data}: IKbOptionsCallBackParams) => {
				return (data as ICategory[]).map(({_id, ...category}) => ({
					id: _id,
					value: _id,
					label: getFieldTranslation({field: category, locale})
				}));
			}
		},
		{
			name: 'organization_structure',
			inputType: INPUT_TYPE.DROPDOWN,
			filterConfig: {
				accordianLabel: 'organization_structure'
			},
			SWRConfig,
			dropdownConfig: {
				api: USERS_APIS.GET_ORG_STRUCTURES
			},
			options: ({data}: IKbOptionsCallBackParams) => {
				return (data as ICategory[]).map(({_id, ...category}) => ({
					id: _id,
					value: _id,
					label: getFieldTranslation({field: category, locale})
				}));
			}
		}
	];
};
