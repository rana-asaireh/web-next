import {InputSchema} from '@bloovo/web-core/ui';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {ADMIN_USERS_APIS} from '@users/_lib/constants/apis';
import {ICategory} from '@jobs/_lib/models/stages.interface';
import {getFieldTranslation} from '@bloovo/web-core/utils';

export const getAgencySharedJobsFilterSchema = ({
	// t,
	locale
}: {
	// t: ITranslateFunction;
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
		}
	];
};
